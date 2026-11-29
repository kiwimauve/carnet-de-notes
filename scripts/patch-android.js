// Ajuste le projet Android généré : permissions, numéro de version.
const fs = require('fs');
const build = process.env.BUILD_NUMBER || '1';

const mf = 'android/app/src/main/AndroidManifest.xml';
let m = fs.readFileSync(mf, 'utf8');
const perms = [
  'android.permission.RECORD_AUDIO',
  'android.permission.POST_NOTIFICATIONS',
  'android.permission.SCHEDULE_EXACT_ALARM',
  'android.permission.RECEIVE_BOOT_COMPLETED',
  'android.permission.VIBRATE',
  'android.permission.WAKE_LOCK',
];
for (const p of perms) {
  if (!m.includes(`"${p}"`)) m = m.replace('</manifest>', `    <uses-permission android:name="${p}" />\n</manifest>`);
}
if (!m.includes('android.speech.RecognitionService')) {
  m = m.replace('</manifest>', '    <queries>\n        <intent>\n            <action android:name="android.speech.RecognitionService" />\n        </intent>\n    </queries>\n</manifest>');
}
fs.writeFileSync(mf, m);

const gf = 'android/app/build.gradle';
let g = fs.readFileSync(gf, 'utf8');
g = g.replace(/versionCode\s+\d+/, `versionCode ${build}`).replace(/versionName\s+"[^"]*"/, `versionName "1.${build}"`);
fs.writeFileSync(gf, g);

const html = 'www/index.html';
fs.writeFileSync(html, fs.readFileSync(html, 'utf8').replace("APP_VERSION='__BUILD__'", `APP_VERSION='${build}'`));
console.log('Android ajusté, version', build);
