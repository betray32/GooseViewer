// Copies the FFmpeg binary for the CURRENT platform into vendor/ so electron-builder can bundle it.
// Skips if vendor/ffmpeg(.exe) already exists (e.g. you placed your own build there).
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const win = process.platform === 'win32';
const out = path.join(__dirname, '..', 'vendor', win ? 'ffmpeg.exe' : 'ffmpeg');
if (fs.existsSync(out)) { console.log('FFmpeg already staged:', out); process.exit(0); }
const pkg = path.dirname(require.resolve('ffmpeg-static/package.json'));
let bin = require('ffmpeg-static');
if (!bin || !fs.existsSync(bin)) {
  execFileSync(process.execPath, [path.join(pkg, 'install.js')], { stdio: 'inherit' });
  bin = require('ffmpeg-static');
}
if (!bin || !fs.existsSync(bin)) { console.error('ffmpeg-static did not provide a binary for this platform.'); process.exit(1); }
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.copyFileSync(bin, out);
if (!win) fs.chmodSync(out, 0o755);
console.log('FFmpeg staged:', out);
