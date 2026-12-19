// Publish only this fork's stamped web directory. Credentials never enter CLI arguments.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parseEnv } from 'node:util';
import { spawnSync } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';

const domain = 'squash.robin.mba';
const read = file => fs.readFileSync(file, 'utf8');
const version = read('version.txt').trim();
if (!/^\d+\.\d+\.\d{5}$/.test(version)) throw new Error('Invalid release stamp');
const web = `dist/v${version}/squash-arcade-v${version}-web`;
for (const dir of ['dist', `dist/v${version}`, web]) {
  if (!fs.lstatSync(dir).isDirectory()) throw new Error('Unsafe deployment directory');
}
const files = [];
const icons = new Set([web+'/favicon.ico', web+'/icons/red-mii-racquet.svg']);
function inspect(dir) {
  for (const entry of fs.readdirSync(dir, {withFileTypes:true})) {
    const file = dir + '/' + entry.name;
    if (entry.isSymbolicLink() || entry.name.startsWith('.')) throw new Error('Links and hidden files are forbidden');
    if (entry.isDirectory()) inspect(file);
    else if (entry.isFile() && (icons.has(file) || /\.(html|js|css|webmanifest|png|json|task|glb|wasm|data|tflite|binarypb)$/.test(file))) {
      files.push(file.slice(web.length));
    } else throw new Error('Unexpected content in web directory');
  }
}
inspect(web);
const worker = read(web+'/sw.js');
const manifest = worker.match(/^const cacheName = 'squash-portrait-([^']+)', files = (\[.*\]);/);
if (manifest?.[1] !== version || JSON.stringify(files.sort()) !== JSON.stringify([...JSON.parse(manifest[2]), '/sw.js'].sort())) {
  throw new Error('Web tree differs from stamped service worker inventory');
}
const metadata = read(web+'/deployment.json');
const home = read(web+'/index.html');
if (metadata !== read('public/deployment.json') || JSON.parse(metadata).version !== version ||
    !home.includes(`<small>v${version}</small>`)) throw new Error('Web release metadata mismatch');
if (process.env.SQUASH_OFFLINE === '1') {
  console.log(`Verified local web tree for v${version}. Publication disabled.`);
  process.exit(0);
}

if (spawnSync('curl', ['--version'], {stdio:'ignore'}).status !== 0) throw new Error('Install curl to verify web deployment');
let { SURGE_LOGIN, SURGE_TOKEN } = process.env;
if (!SURGE_LOGIN || !SURGE_TOKEN) {
  const roots = process.env.ADMIN_MANUAL_HOME ? [process.env.ADMIN_MANUAL_HOME] :
    [path.join(os.homedir(), 'Admin-Manual'), '/workspace/Admin-Manual'];
  const file = roots.map(root => path.join(root, 'CREDENTIALS/global-infrastructure/surge.env')).find(fs.existsSync);
  if (!file) throw new Error('Set SURGE_LOGIN and SURGE_TOKEN or configure the Admin Manual');
  ({ SURGE_LOGIN, SURGE_TOKEN } = parseEnv(read(file)));
}
if (!SURGE_LOGIN || !SURGE_TOKEN) throw new Error('Missing Surge credentials');
console.log(`Publishing v${version} to https://${domain}/`);
const env = {...process.env, SURGE_LOGIN, SURGE_TOKEN};
if (env.HTTPS_PROXY || env.https_proxy) env.NODE_USE_ENV_PROXY ??= '1';
// Surge writes .surge/ and CNAME during publication. Isolate those files
// from later deployments and Tauri's embedded copy of this release.
const upload = fs.mkdtempSync(path.join(os.tmpdir(), 'squash-surge-'));
try {
  fs.cpSync(web, upload, { recursive: true });
  const result = spawnSync('surge', ['--project', upload, '--domain', domain], {
    cwd:upload, stdio:'ignore', timeout:300000, env
  });
  if (result.error?.code === 'ENOENT') throw new Error('Install the Surge CLI on PATH');
  if (result.status !== 0) throw new Error('Surge publication failed. Check connectivity and deployment permissions.');
} finally {
  fs.rmSync(upload, { recursive:true, force:true });
}

function matches(resource, expected) {
  const url = `https://${domain}/${resource}?release=${version}`;
  const response = spawnSync('curl', ['-qfsS', '--max-time', '12', '--header', 'Cache-Control: no-cache', url], {encoding:'utf8'});
  return response.status === 0 && response.stdout === expected;
}
for (let attempt = 0; attempt < 10; attempt++) {
  if (attempt) await sleep(5000);
  if (matches('deployment.json', metadata) && matches('', home)) {
    console.log(`Verified https://${domain}/ and deployment.json for v${version}`);
    process.exit(0);
  }
}
throw new Error('Published files could not be verified over HTTPS. Check DNS, TLS and the served release before continuing.');
