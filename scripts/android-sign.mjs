// Sign only after Gradle and its build hooks have finished. No signing material enters Gradle.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

const [signing, tools, sourceApk, sourceAab, apk, aab] = process.argv.slice(2);
const key = join(signing, 'production.keystore');
const properties = readFileSync(join(signing, 'keystore.properties'), 'utf8');
function setting(name) {
  const match = properties.match(new RegExp('^' + name + '[ \\t]*=[ \\t]*(.+)$', 'm'));
  if (!match) throw new Error('Missing signing property ' + name);
  return match[1].trim();
}
const alias = setting('keyAlias');
const env = {
  JAVA_HOME: process.env.JAVA_HOME,
  PATH: process.env.PATH,
  HOME: process.env.HOME,
  STORE_PASSWORD: setting('storePassword'),
  KEY_PASSWORD: setting('keyPassword')
};
const signer = join(tools, 'apksigner');
const jar = join(env.JAVA_HOME, 'bin', 'jarsigner');
execFileSync(signer, ['sign', '--ks', key, '--ks-key-alias', alias, '--ks-pass', 'env:STORE_PASSWORD',
  '--key-pass', 'env:KEY_PASSWORD', '--v4-signing-enabled', 'false', '--out', apk, sourceApk], {env});
execFileSync(jar, ['-keystore', key, '-storepass:env', 'STORE_PASSWORD', '-keypass:env', 'KEY_PASSWORD',
  '-signedjar', aab, sourceAab, alias], {env});
execFileSync(signer, ['verify', apk]);
const check = execFileSync(jar, ['-J-Duser.language=en', '-verify', aab], {encoding:'utf8'});
if (!check.includes('jar verified.') || check.includes('unsigned entries')) throw new Error('AAB signature did not verify');
console.log('APK and AAB signatures verified.');
