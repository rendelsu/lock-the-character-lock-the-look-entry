import fs from "fs";

process.umask(0o022);

const lines = [
  "LOCK THE LOOK: swap [brackets], never locks.",
  "1 SHEET: front/side/back+6 expressions: Milo, round face/teal bob/amber eyes/mustard hoodie/red sneakers, 4-head proportions. Anchors face/hair/outfit/palette/proportions verbatim every prompt. Sheet=ref; LoRA if supported (15-25 frames, milo_x).",
  "2 SHOT: \"[anchors],[action],[emotion],medium shot,soft light,flat 2D storybook,seed 4217; neg: extra fingers,morphing face,outfit change,watermark.\" 1 action/3-5s, seed-locked, ref .7-.85.",
  "3 CONTINUITY: ref stills: wardrobe/props/backgrounds; last frame N=first input N+1; cut on movement; fixed direction/light side.",
  "4 SOUND: named voice, pitch/pace locked; dialogue first: 12-14 chars/s, .3s pauses; lip-sync to final audio; ambience -28dB/music -18dB under dialogue; SFX on action.",
  "5 QC: reject drift vs sheet; deflicker, 24fps interpolation, 2x upscale last; export 1080x1920 CRF18 -14 LUFS.",
  "FIX: drift>raise ref/shorten; flicker>less motion+deflicker; lips>re-sync audio; style>paste style+neg as-is.",
];

const text = lines.join("\n");
const charCount = [...text].length;
if (charCount < 1 || charCount > 1000 || text.trim() === "") {
  throw new Error(
    "Invalid entry: expected 1-1000 characters, got " + charCount + "."
  );
}

const dir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(dir, { recursive: true, mode: 0o755 });

const file = dir + "/entry.txt";
fs.writeFileSync(file, text + "\n", { encoding: "utf8", mode: 0o644 });
fs.chmodSync(file, 0o644);
