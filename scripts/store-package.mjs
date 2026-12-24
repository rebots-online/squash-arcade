// Native Windows only. Identity and publisher must match this title in Partner Center.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const [binary, output] = process.argv.slice(2);
const { STORE_IDENTITY, STORE_PUBLISHER, STORE_DISPLAY_NAME } = process.env;
if (!STORE_IDENTITY || !STORE_PUBLISHER || !STORE_DISPLAY_NAME) {
  throw new Error('Set STORE_IDENTITY, STORE_PUBLISHER and STORE_DISPLAY_NAME from Partner Center to build an MSIX.');
}
const escape = value => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const [major, minor, build] = fs.readFileSync('version.txt','utf8').trim().split('.').map(Number);
// Windows limits each part to 65535 and the Store reserves the fourth.
const target = process.env.CARGO_TARGET_DIR || 'src-tauri/target';
fs.mkdirSync(target, {recursive: true});
fs.mkdirSync(path.dirname(output), {recursive: true});
const folder = fs.mkdtempSync(path.join(target, 'store-'));
fs.copyFileSync(binary, path.join(folder, 'squash-arcade.exe'));
for (const icon of ['StoreLogo', 'Square44x44Logo', 'Square150x150Logo']) {
  fs.copyFileSync('src-tauri/icons/'+icon+'.png', path.join(folder, icon+'.png'));
}
fs.writeFileSync(path.join(folder, 'AppxManifest.xml'), `<?xml version="1.0" encoding="utf-8"?>
<Package xmlns="http://schemas.microsoft.com/appx/manifest/foundation/windows10"
 xmlns:uap="http://schemas.microsoft.com/appx/manifest/uap/windows10"
 xmlns:rescap="http://schemas.microsoft.com/appx/manifest/foundation/windows10/restrictedcapabilities"
 IgnorableNamespaces="uap rescap">
 <Identity Name="${escape(STORE_IDENTITY)}" Publisher="${escape(STORE_PUBLISHER)}" ProcessorArchitecture="x64" Version="${major}.${minor}.${Math.floor(build / 10)}.0"/>
 <Properties>
  <DisplayName>Squash Arcade</DisplayName>
  <PublisherDisplayName>${escape(STORE_DISPLAY_NAME)}</PublisherDisplayName>
  <Logo>StoreLogo.png</Logo>
 </Properties>
 <Dependencies><TargetDeviceFamily Name="Windows.Desktop" MinVersion="10.0.19041.0" MaxVersionTested="10.0.22621.0"/></Dependencies>
 <Resources><Resource Language="en-US"/></Resources>
 <Applications><Application Id="SquashArcade" Executable="squash-arcade.exe" EntryPoint="Windows.FullTrustApplication">
  <uap:VisualElements DisplayName="Squash Arcade" Description="Play squash with your own portrait" BackgroundColor="#082842" Square44x44Logo="Square44x44Logo.png" Square150x150Logo="Square150x150Logo.png"/>
 </Application></Applications>
 <Capabilities><rescap:Capability Name="runFullTrust"/><DeviceCapability Name="webcam"/></Capabilities>
</Package>`);
// The Windows SDK is not on PATH by default. Use its newest x64 MakeAppx.
const kits = path.join(process.env['ProgramFiles(x86)'] || '', 'Windows Kits/10/bin');
const sdk = !fs.existsSync(kits) ? undefined : fs.readdirSync(kits)
  .filter(name => /^10\./.test(name) && fs.existsSync(path.join(kits, name, 'x64/makeappx.exe')))
  .sort((a, b) => a.localeCompare(b, 'en', {numeric: true})).at(-1);
const tool = process.env.MAKEAPPX || (sdk ? path.join(kits, sdk, 'x64/makeappx.exe') : 'MakeAppx.exe');
execFileSync(tool, ['pack','/o','/d', folder,'/p',output], {stdio:'inherit'});
fs.rmSync(folder, {recursive: true});
