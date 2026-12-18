// Verify the installed game against the compiled executable, including
// Tauri's documented three-byte NSIS bundle identifier (tauri-utils/platform.rs).
import { readFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
const [source, packageFile] = process.argv.slice(2);
const expected = readFileSync(source);
if (packageFile.endsWith('-setup.exe') && source.endsWith('.exe')) {
  const offset = expected.indexOf('__TAURI_BUNDLE_TYPE_VAR_UNK');
  assert.notEqual(offset, -1, 'No unbundled Tauri identifier');
  expected.write('__TAURI_BUNDLE_TYPE_VAR_NSS', offset);
}
const extracted = readFileSync(0);
assert(expected.equals(extracted), `Unexpected payload in ${packageFile} for ${source}`);
