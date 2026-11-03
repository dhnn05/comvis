import { cp, copyFile, mkdir, writeFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const packageDir = path.join(root, 'node_modules', '@mediapipe', 'tasks-vision');
const outputDir = path.join(root, 'dist');
const mediapipeDir = path.join(outputDir, 'mediapipe');

await mkdir(mediapipeDir, { recursive: true });
await copyFile(path.join(root, 'index.html'), path.join(outputDir, 'index.html'));
// Semua file vision bundle dan WASM disajikan dari domain Netlify sendiri.
await copyFile(path.join(packageDir, 'vision_bundle.mjs'), path.join(mediapipeDir, 'vision_bundle.mjs'));
await cp(path.join(packageDir, 'wasm'), path.join(mediapipeDir, 'wasm'), { recursive: true });
console.log('MediaPipe JavaScript dan WASM berhasil disalin ke dist/mediapipe');

const modelUrl = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
const localModel = path.join(mediapipeDir, 'hand_landmarker.task');

// Upayakan model juga disimpan lokal. Jika download model gagal pada build,
// index.html punya fallback ke model resmi Google saat runtime.
if (process.env.SKIP_MODEL_DOWNLOAD === '1') {
  console.log('SKIP_MODEL_DOWNLOAD=1: unduhan model dilewati untuk pengujian build.');
} else {
  try {
    const res = await fetch(modelUrl, { signal: AbortSignal.timeout(60000) });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const bytes = new Uint8Array(await res.arrayBuffer());
    if (bytes.byteLength < 100_000) throw new Error('File model terlalu kecil.');
    await writeFile(localModel, bytes);
    console.log('Model hand_landmarker.task terunduh:', (await stat(localModel)).size, 'bytes');
  } catch (error) {
    console.warn('Model tidak dapat diunduh saat build:', error.message);
    console.warn('Website akan menggunakan URL model resmi sebagai fallback.');
  }
}
console.log('Build selesai. Folder yang dipublikasikan Netlify: dist');
