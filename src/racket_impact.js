// A squash ball compresses against the strings for only a few milliseconds.
// Model the pressure pulse, rubbing contact, and the rapidly damped response
// of the frame separately. No sequencer, pitched reward or recorded sample.
const profiles = {
  // gain, rubber body, string bite, friction, friction decay (seconds)
  volleyDrop: [.71, .69, .86, .78, .0045],
  drop:       [.65, .78, .64, .89, .0065],
  lob:        [.83, 1.08, .54, .38, .005],
  drive:      [1, 1, 1, .36, .003],
  boast:      [.93, .9, .87, .73, .005],
  kill:       [1.08, 1.04, 1.22, .29, .0023]
};

export function renderRacketHit(sampleRate, shotType = 'drive', speedMps = 25, random = Math.random) {
  const family = String(shotType).toLowerCase();
  const profile = /drop|slice/.test(family) ? (family.includes('volley') ? 'volleyDrop' : 'drop')
    : family.includes('lob') ? 'lob' : family.includes('boast') ? 'boast'
    : /kill|smash/.test(family) ? 'kill' : 'drive';
  const [gain, body, bite, friction, decay] = profiles[profile];
  const power = Math.max(0, Math.min(1, (Number.isFinite(speedMps) ? speedMps : 25) / 45));
  const samples = new Float32Array(Math.ceil(sampleRate * .128));
  const length = Math.floor(sampleRate * .075);
  const crack = bite * (.52 + .76 * power);
  const amplitude = gain * (.35 + .60 * Math.sqrt(power)) * (.97 + .06 * random());

  // Difference of two low-pass responses shapes the initial snap and the
  // slightly longer brushed noise where an open face cuts under the ball.
  const smooth = hz => 1 - Math.exp(-2 * Math.PI * hz / sampleRate);
  const low = smooth(1050), high = smooth(5100 + 3100 * power);
  const snapDecay = Math.exp(-1 / (sampleRate * .0016));
  const rubDecay = Math.exp(-1 / (sampleRate * decay));
  let slow = 0, fast = 0, snap = .47 * crack, rub = .30 * friction;
  for (let i = 0; i < length; i++) {
    const noise = random() * 2 - 1;
    fast += high * (noise - fast);
    slow += low * (noise - slow);
    samples[i] = (fast - slow) * (snap + rub) * Math.min(1, i / (.00032 * sampleRate));
    snap *= snapDecay;
    rub *= rubDecay;
  }

  // Impulse responses of the rubber, hollow frame and string bed. Each
  // mode stays at a fixed frequency and starts with the same contact.
  const modes = [
    [186, .21 * body, .0046], [337, .20 * body, .0061],
    [564, .14 * body, .0084], [936, .105 * crack, .0093],
    [1391, .097 * crack, .0068], [2123, .074 * crack, .0046],
    [3219, .052 * crack, .0032]
  ];
  for (const [hz, weight, seconds] of modes) {
    if (hz >= sampleRate * .46) continue;
    const angle = 2 * Math.PI * hz * (.983 + random() * .034) / sampleRate;
    const radius = Math.exp(-1 / (sampleRate * seconds));
    const a = 2 * radius * Math.cos(angle), b = radius * radius;
    let previous = 0, value = weight * Math.sin(angle) * (.87 + random() * .26);
    for (let i = 1; i < length; i++) {
      samples[i] += value;
      const next = a * value - b * previous;
      previous = value;
      value = next;
    }
  }

  // A few softened wall returns. Read only the dry impact, never recirculate.
  const dry = samples.subarray(0, length).slice();
  for (const [time, level] of [[.0087, .13], [.0152, -.093], [.0239, .071], [.0361, .046], [.0486, -.031]]) {
    const delay = Math.round((time + .0007 * random()) * sampleRate);
    let filtered = 0;
    const coefficient = smooth(3700);
    for (let i = 0; i < length; i++) {
      filtered += coefficient * (dry[i] - filtered);
      samples[i + delay] += level * filtered;
    }
  }
  for (let i = 0; i < samples.length; i++) samples[i] = .92 * Math.tanh(amplitude * samples[i]);
  return samples;
}
