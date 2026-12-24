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
const folder = fs.mkdtempSync('src-tauri/target/store-');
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
execFileSync('MakeAppx.exe', ['pack','/d', folder,'/p',output], {stdio:'inherit'});
