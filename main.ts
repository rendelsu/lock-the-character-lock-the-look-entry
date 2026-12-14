// Lock the Character, Lock the Look — character consistency entry.
import fs from "fs";
process.umask(0o022);
const lines = [
  "LOCK THE LOOK: swap [brackets], never locks.",
  "1 SHEET: front/side/back+6 expressions: Milo, round face/teal bob/amber eyes/mustard hoodie/red sneakers, 4-head proportions. Anchors face/hair/outfit/palette/proportions verbatim every prompt. Sheet=ref; LoRA if supported (15-25 frames, milo_x).",
  "2 SHOT: \"[anchors],[action],[emotion],medium shot,soft light,flat 2D storybook,seed 4217; neg: extra fingers,morphing face,outfit change,watermark.\" 1 action/3-5s, seed-locked, ref .7-.85.",
  "3 CONTINUITY: ref stills: wardrobe/props/backgrounds; last frame N=first input N+1; cut on movement; fixed direction/light side.",
  "4 SOUND: named voice, pitch/pace locked; dialogue first: 12-14 chars/s, .3s pauses; lip-sync to final audio; ambience -28dB/music -18dB under dialogue; SFX on action.",
  "5 QC: reject drift vs sheet; deflicker, 24fps interpolation, 2x upscale last; export 1080x1920 CRF18 -14 LUFS.",
  "FIX: drift>raise ref/shorten; flicker>less motion+deflicker; lips>re-sync audio; style>paste style+neg as-is."
];
const text = lines.join("\n");
const len = [...text].length;
if (!text || len < 1 || len > 1000) {
  throw new Error("entry text length out of range: " + len);
}
const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outPath = outDir + "/entry.txt";
fs.writeFileSync(outPath, text + "\n", { mode: 0o644 });
fs.chmodSync(outPath, 0o644);
