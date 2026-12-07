import fs from 'node:fs';
import path from 'node:path';

const manifestPath = path.resolve('android/app/src/main/AndroidManifest.xml');
if (!fs.existsSync(manifestPath)) {
  console.error('AndroidManifest.xml not found at', manifestPath);
  process.exit(1);
}

let xml = fs.readFileSync(manifestPath, 'utf8');
const perms = [
  'android.permission.INTERNET',
  'android.permission.RECORD_AUDIO',
  'android.permission.CAMERA',
  'android.permission.MODIFY_AUDIO_SETTINGS'
];

for (const p of perms) {
  if (!xml.includes(p)) {
    xml = xml.replace(
      '<application',
      `    <uses-permission android:name="${p}" />\n    <application`
    );
  }
}

fs.writeFileSync(manifestPath, xml, 'utf8');
console.log('Updated AndroidManifest.xml with audio/camera/network permissions.');
