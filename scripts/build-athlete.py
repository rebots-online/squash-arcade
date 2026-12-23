"""Bake the CC0 MakeHuman/MPFB2 base human into a clothed, skinned athlete GLB.

usage: build_athlete.py <mpfb2 data dir> <out.glb>
Needs numpy. Units become metres, Y up, facing +Z. Rest bones have no rotation.
"""
import gzip, json, struct, sys
from pathlib import Path
import numpy as np

root, out = Path(sys.argv[1]), Path(sys.argv[2])
verts, uvs, faces, groups = [], [], [], []
name, members = None, {}
for line in open(root / '3dobjs/base.obj'):
    p = line.split()
    if not p: continue
    if p[0] == 'v': verts.append([float(x) for x in p[1:4]])
    elif p[0] == 'vt': uvs.append([float(x) for x in p[1:3]])
    elif p[0] == 'g': name = p[1]
    elif p[0] == 'f':
        c = [[int(x) - 1 for x in q.split('/')[:2]] for q in p[1:]]
        members.setdefault(name, set()).update(q[0] for q in c)
        faces.append(c); groups.append(name)
v = np.array(verts); uvs = np.array(uvs)

def morph(rel, amount):
    for line in gzip.open(root / 'targets/macrodetails' / (rel + '.target.gz'), 'rt'):
        p = line.split()
        if len(p) == 4 and p[0] != '#':
            v[int(p[0])] += amount * np.array([float(x) for x in p[1:]])
# An athletic adult, close to the model's full muscle setting.
morph('caucasian-male-young', .5); morph('african-male-young', .5)
for m, a in (('averagemuscle', .2), ('maxmuscle', .8)):
    morph(f'universal-male-young-{m}-averageweight', a)
    morph(f'proportions/male-young-{m}-averageweight-idealproportions', a * .7)
v *= .1

rig = json.load(open(root / 'rigs/standard/rig.game_engine.json'))
rig = rig.get('bones', rig)
weights = json.load(open(root / 'rigs/standard/weights.game_engine.json'))['weights']
def joint(end):
    s = end['strategy']
    if s == 'CUBE': return v[sorted(members[end['cube_name']])].mean(0)
    if s == 'VERTEX': return v[end['vertex_index']]
    return v[end['vertex_indices']].mean(0)
head = {b: joint(d['head']) for b, d in rig.items()}
tail = {b: joint(d['tail']) for b, d in rig.items()}
floor = v[sorted(members['body'])][:, 1].min()
v[:, 1] -= floor
for d in (head, tail):
    for b in d: d[b] = d[b] - [0, floor, 0]

bones = [b for b in rig if b != 'Root']
# Twist helpers stop the forearm and upper arm wringing shut when the racket turns.
for s in 'lr':
    for b in ('upperarm', 'lowerarm'):
        bones.append(f'{b}_twist_{s}')
        head[f'{b}_twist_{s}'], tail[f'{b}_twist_{s}'] = head[f'{b}_{s}'], tail[f'{b}_{s}']
index = {b: i for i, b in enumerate(bones)}
W = np.zeros((len(v), len(bones)))
for b, rows in weights.items():
    if b in index:
        for i, w in rows: W[i, index[b]] = w
for s in 'lr':
    for b in ('upperarm', 'lowerarm'):
        a = index[f'{b}_{s}']; h, t = head[f'{b}_{s}'], head[('lowerarm_' if b == 'upperarm' else 'hand_') + s]
        f = np.clip(((v - h) @ (t - h)) / ((t - h) @ (t - h)), 0, 1)
        W[:, index[f'{b}_twist_{s}']] = W[:, a] * f
        W[:, a] *= 1 - f
print('unweighted helper verts', int((W[sorted(members['helper-tights'])].sum(1) < .01).sum()))

def along(p, a, b): return ((p - a) @ (b - a)) / ((b - a) @ (b - a))
def side(p): return np.where(p[:, 0] > 0, 'l', 'r')
def limb(p, first, second):
    r = np.empty(len(p)); s = side(p)
    for k in 'lr':
        m = s == k; r[m] = along(p[m], head[f'{first}_{k}'], head[f'{second}_{k}'])
    return r
dom = np.array([b.replace('_twist', '') for b in bones])[W.argmax(1)]
fam = np.char.partition(dom.astype(str), '_')[:, 0]

class Part:
    def __init__(s, group, keep, subdivide=0):
        sel = [f for f, g in zip(faces, groups) if g == group and all(keep[c[0]] for c in f)]
        ids, inv = np.unique([[c[0] for c in f] for f in sel], return_inverse=True)
        s.q = inv.reshape(-1, 4); s.p = v[ids].copy(); s.w = W[ids].copy()
        s.uv = np.zeros((len(ids), 2)); 
        for f, r in zip(sel, s.q):
            for c, i in zip(f, r): s.uv[i] = uvs[c[1]]
        for _ in range(subdivide): s.split()
    def split(s):
        q = s.q; n = len(s.p)
        e = np.sort(np.stack([q, np.roll(q, -1, 1)], -1).reshape(-1, 2), 1)
        ue, inv = np.unique(e, axis=0, return_inverse=True); inv = inv.reshape(-1, 4)
        mid = n + inv; ctr = n + len(ue) + np.arange(len(q))
        for a in ('p', 'w', 'uv'):
            x = getattr(s, a); setattr(s, a, np.concatenate([x, x[ue].mean(1), x[q].mean(1)]))
        s.q = np.concatenate([np.stack([q[:, k], mid[:, k], ctr, mid[:, k-1]], 1) for k in range(4)])
    def edges(s):
        e = np.sort(np.stack([s.q, np.roll(s.q, -1, 1)], -1).reshape(-1, 2), 1)
        return np.unique(e, axis=0, return_counts=True)
    def smooth(s, n, amt=.5, rim=False):
        e, c = s.edges(); b = np.unique(e[c == 1])
        for _ in range(n):
            acc = np.zeros_like(s.p); k = np.zeros(len(s.p))
            for i, j in ((0, 1), (1, 0)): np.add.at(acc, e[:, i], s.p[e[:, j]]); np.add.at(k, e[:, i], 1)
            new = s.p + amt * (acc / k[:, None] - s.p)
            if not rim: new[b] = s.p[b]
            s.p = new
    def even_rims(s, n=60):
        e, c = s.edges(); e = e[c == 1]; ids = np.unique(e)
        for _ in range(n):
            acc = np.zeros_like(s.p); k = np.zeros(len(s.p))
            for i, j in ((0, 1), (1, 0)): np.add.at(acc, e[:, i], s.p[e[:, j]]); np.add.at(k, e[:, i], 1)
            s.p[ids] += .5 * (acc[ids] / k[ids, None] - s.p[ids])
    def normals(s):
        a, b, c, d = (s.p[s.q[:, i]] for i in range(4))
        fn = np.cross(c - a, d - b); n = np.zeros_like(s.p)
        for i in range(4): np.add.at(n, s.q[:, i], fn)
        return n / np.maximum(1e-9, np.linalg.norm(n, axis=1, keepdims=True))
    def hem(s, depth):
        """Fold open edges inward so cloth has visible thickness."""
        e = np.stack([s.q, np.roll(s.q, -1, 1)], -1).reshape(-1, 2)
        key = np.sort(e, 1); _, inv, c = np.unique(key, axis=0, return_inverse=True, return_counts=True)
        rim = e[c[inv.ravel()] == 1]; ids, r = np.unique(rim, return_inverse=True); r = r.reshape(-1, 2)
        n = s.normals(); start = len(s.p)
        s.p = np.concatenate([s.p, s.p[ids] - n[ids] * depth]); s.w = np.concatenate([s.w, s.w[ids]]); s.uv = np.concatenate([s.uv, s.uv[ids]])
        s.q = np.concatenate([s.q, np.stack([rim[:, 1], rim[:, 0], start + r[:, 0], start + r[:, 1]], 1)])

s01 = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
arm = limb(v, 'upperarm', 'lowerarm'); thigh = limb(v, 'thigh', 'calf'); calf = limb(v, 'calf', 'foot')
isarm = np.isin(fam, ['upperarm', 'lowerarm', 'hand', 'index', 'middle', 'ring', 'pinky', 'thumb'])
isleg = np.isin(fam, ['thigh', 'calf', 'foot', 'ball'])
hipY = head['thigh_l'][1]; neckY = head['neck_01'][1]; waist = hipY + .10

s01z = lambda z: np.clip((z + .02) / .1, 0, 1)
headcut = 1.61
skin = Part('body', (isarm & (arm > .3)) | (isleg & (fam != 'foot') & (fam != 'ball') & (thigh > .35) & (calf < .75))
            | ((v[:, 1] > neckY - .13) & (v[:, 1] < headcut) & ~isarm))
# Run the neck up inside the photo head, without the base model's own jaw.
y = skin.p[:, 1]; neck = (y > neckY - .05) & (np.abs(skin.p[:, 0]) < .12)
c = np.array([0, .004]); r = skin.p[:, [0, 2]] - c; d = np.linalg.norm(r, axis=1)
limit = np.where(y > 1.525, .056, np.inf)
skin.p[neck, 0] = (c[0] + r[:, 0] * np.minimum(1, limit / np.maximum(d, 1e-6)))[neck]
skin.p[neck, 2] = (c[1] + r[:, 1] * np.minimum(1, limit / np.maximum(d, 1e-6)))[neck]
socks = Part('body', isleg & (calf > .5) & (v[:, 1] > .045))
t = Part('helper-tights', ((~isarm) & (v[:, 1] > hipY + .005) & (v[:, 1] < neckY + .012 - .045 * s01z(v[:, 2]))) | (isarm & (arm < .56)), 2)
shorts = Part('helper-tights', ((v[:, 1] < waist) & ~isarm & (~isleg | (thigh < .62))), 2)

def cloth(part, base, extra, folds):
    part.even_rims()
    part.smooth(10, .5, True)
    n = part.normals(); p = part.p.copy()
    part.p = p + n * (base + extra(p))[:, None]
    part.smooth(5, .5, True)
    n = part.normals(); part.p = part.p + n * folds(p)[:, None]
    part.smooth(1, .4, True); part.even_rims(12)
def shirtExtra(p):
    chest = neckY - .19
    torso = np.abs(p[:, 0]) < .19
    drape = s01(chest - p[:, 1], 0, .30) * .026
    a = limb(p, 'upperarm', 'lowerarm')
    sleeve = np.where(np.abs(p[:, 0]) > .17, s01(a, .1, .56) * .017, 0)
    collar = -s01(p[:, 1], neckY - .03, neckY + .03) * .006
    return np.where(torso, drape, 0) + sleeve + collar
def shirtFolds(p):
    x, y, z = p.T
    low = s01(neckY - .2 - y, 0, .3)
    f = np.sin(46*y + 9*x*np.sign(x) + 3*np.sin(11*x + 5*z)) * .0020 * low
    f += np.sin(31*np.arctan2(x, z) / 3 + 7*y) * .0045 * low
    # Tension lines run from the armpit toward the chest and lower back.
    d = np.hypot(np.abs(x) - .16, y - (neckY - .15))
    f += np.sin(120*(y + .7*np.abs(x))) * .0011 * np.exp(-(d / .085)**2)
    a = limb(p, 'upperarm', 'lowerarm')
    return f + np.where(np.abs(x) > .2, np.sin(a*24 + 6*z) * .0012 * s01(a, .1, .4), 0)
def shortExtra(p):
    k = limb(p, 'thigh', 'calf')
    return s01(k, -.05, .6) * .026 + .002
def shortFolds(p):
    x, y, z = p.T; k = limb(p, 'thigh', 'calf')
    a = np.arctan2(np.abs(x) - .1, z)
    return np.sin(5*a + 14*y) * .0062 * s01(k, .05, .6) + np.sin(70*y + 9*np.abs(x)) * .0022 * (1 - s01(k, .1, .4))
cloth(t, .009, shirtExtra, shirtFolds); cloth(shorts, .004, shortExtra, shortFolds)
socks.p += socks.normals() * .004
for part, d in ((t, .010), (shorts, .012), (socks, .004)): part.hem(d)

# --- GLB
blob, views, acc = bytearray(), [], []
def put(a, kind, target=None, bounds=False):
    a = np.ascontiguousarray(a)
    while len(blob) % 4: blob.append(0)
    view = {'buffer': 0, 'byteOffset': len(blob), 'byteLength': a.nbytes}
    if target: view['target'] = target
    views.append(view); blob.extend(a.tobytes())
    d = {'bufferView': len(views)-1, 'count': len(a), 'type': kind,
         'componentType': {'float32': 5126, 'uint16': 5123, 'uint8': 5121, 'uint32': 5125}[a.dtype.name]}
    if a.dtype == np.uint8: d['normalized'] = True
    if bounds: d['min'], d['max'] = a.min(0).tolist(), a.max(0).tolist()
    acc.append(d); return len(acc)-1
nodes = [{'name': b, 'translation': head[b].tolist(), 'extras': {'tail': tail[b].tolist()}} for b in bones]
ibm = np.tile(np.eye(4), (len(bones), 1, 1)); ibm[:, 3, :3] = [-head[b] for b in bones]
skinAcc = put(ibm.astype('f4').reshape(-1, 16), 'MAT4')
meshes, mats, tris = [], [], 0
for label, part in (('skin', skin), ('jersey', t), ('shorts', shorts), ('socks', socks)):
    top = np.argsort(-part.w, 1)[:, :4]; w = np.take_along_axis(part.w, top, 1)
    w /= np.maximum(1e-9, w.sum(1, keepdims=True)); w8 = np.round(w * 255).astype(int); w8[:, 0] += 255 - w8.sum(1)
    tri = np.concatenate([part.q[:, [0, 1, 2]], part.q[:, [0, 2, 3]]]).ravel(); tris += len(tri)//3
    prim = {'attributes': {'POSITION': put(part.p.astype('f4'), 'VEC3', 34962, True),
        'NORMAL': put(part.normals().astype('f4'), 'VEC3', 34962), 'TEXCOORD_0': put(part.uv.astype('f4'), 'VEC2', 34962),
        'JOINTS_0': put(top.astype('u2'), 'VEC4', 34962), 'WEIGHTS_0': put(w8.astype('u1'), 'VEC4', 34962)},
        'indices': put(tri.astype('u2'), 'SCALAR', 34963), 'material': len(mats)}
    mats.append({'name': label}); meshes.append({'name': label, 'primitives': [prim]})
    print(label, len(part.p), 'verts', len(tri)//3, 'tris')
n = len(nodes)
nodes += [{'name': m['name'], 'mesh': i, 'skin': 0} for i, m in enumerate(meshes)]
doc = {'asset': {'version': '2.0', 'generator': 'build_athlete.py', 'copyright': 'CC0 1.0. MakeHuman / MPFB2 base human'},
       'scene': 0, 'scenes': [{'nodes': list(range(len(nodes)))}], 'nodes': nodes, 'meshes': meshes, 'materials': mats,
       'skins': [{'joints': list(range(n)), 'inverseBindMatrices': skinAcc}], 'accessors': acc, 'bufferViews': views,
       'buffers': [{'byteLength': len(blob)}]}
j = json.dumps(doc, separators=(',', ':')).encode(); j += b' ' * (-len(j) % 4); blob += b'\0' * (-len(blob) % 4)
out.write_bytes(struct.pack('<4sII', b'glTF', 2, 28 + len(j) + len(blob)) + struct.pack('<I4s', len(j), b'JSON') + j + struct.pack('<I4s', len(blob), b'BIN\0') + blob)
print(out.stat().st_size // 1024, 'KB', tris, 'tris', 'height', v[sorted(members['body'])][:, 1].max().round(3))
for b in ('thigh_l', 'calf_l', 'foot_l', 'upperarm_l', 'lowerarm_l', 'hand_l', 'neck_01', 'head', 'middle_01_l'): print(b, head[b].round(3))
