import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ffmpegPath from "ffmpeg-static";
import sharp from "sharp";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(SCRIPT_DIR, "..");

const SOURCE_VIDEO = path.resolve(
  REPO_ROOT,
  "..",
  "guangzhou-source-preview.mp4",
);
const OUTPUT_DIR = path.resolve(REPO_ROOT, "public", "videos");
const TEMP_FRAME = path.join(OUTPUT_DIR, "_tmp-poster-frame.png");
const POSTER_WEBP = path.join(OUTPUT_DIR, "guangzhou-poster.webp");
const VIDEO_WEBM = path.join(OUTPUT_DIR, "guangzhou-bg.webm");
const VIDEO_MP4 = path.join(OUTPUT_DIR, "guangzhou-bg.mp4");

function formatKB(filePath) {
  const bytes = fs.statSync(filePath).size;
  return `${(bytes / 1024).toFixed(1)} KB (${bytes} B)`;
}

function runFfmpeg(label, args) {
  console.log(`\n[ffmpeg] ${label}...`);
  const result = spawnSync(ffmpegPath, ["-y", ...args], {
    stdio: "inherit",
  });
  if (result.error) {
    throw result.error;
  }
  if (result.status !== 0) {
    throw new Error(`ffmpeg exited with code ${result.status} during: ${label}`);
  }
}

async function main() {
  if (!ffmpegPath || !fs.existsSync(ffmpegPath)) {
    throw new Error(
      `ffmpeg-static binary not found at: ${String(ffmpegPath)}`,
    );
  }
  if (!fs.existsSync(SOURCE_VIDEO)) {
    throw new Error(`Source video not found at: ${SOURCE_VIDEO}`);
  }

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  console.log(`Source: ${SOURCE_VIDEO} -> ${formatKB(SOURCE_VIDEO)}`);

  try {
    // 1. Extract 1st clean frame (~0.10s) and convert to optimized WebP poster (no upscaling past 1044px native)
    runFfmpeg("Extract poster frame", [
      "-ss",
      "00:00:00.100",
      "-i",
      SOURCE_VIDEO,
      "-frames:v",
      "1",
      "-update",
      "1",
      "-vf",
      "scale=960:-2",
      TEMP_FRAME,
    ]);

    await sharp(TEMP_FRAME)
      .resize({ width: 960, height: 540, fit: "cover", position: "center" })
      .webp({ quality: 68, effort: 6 })
      .toFile(POSTER_WEBP);

    // 2. WebM VP9 (no audio, 960px wide, 24fps — tuned smaller than MP4 for ambient background)
    runFfmpeg("Encode WebM VP9", [
      "-i",
      SOURCE_VIDEO,
      "-an",
      "-vf",
      "scale=960:-2,fps=24",
      "-c:v",
      "libvpx-vp9",
      "-crf",
      "42",
      "-b:v",
      "0",
      "-row-mt",
      "1",
      "-deadline",
      "good",
      "-cpu-used",
      "2",
      VIDEO_WEBM,
    ]);

    // 3. MP4 H.264 fallback (no audio, faststart, yuv420p)
    runFfmpeg("Encode MP4 H.264", [
      "-i",
      SOURCE_VIDEO,
      "-an",
      "-vf",
      "scale=960:-2,fps=24",
      "-c:v",
      "libx264",
      "-preset",
      "slow",
      "-crf",
      "31",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
      VIDEO_MP4,
    ]);

    console.log("\n=== Video Optimization Summary ===");
    console.log(`Source MP4 : ${formatKB(SOURCE_VIDEO)}`);
    console.log(`Poster WebP: ${formatKB(POSTER_WEBP)}`);
    console.log(`WebM VP9   : ${formatKB(VIDEO_WEBM)}`);
    console.log(`MP4 H.264  : ${formatKB(VIDEO_MP4)}`);
  } finally {
    if (fs.existsSync(TEMP_FRAME)) {
      fs.unlinkSync(TEMP_FRAME);
    }
  }
}

main().catch((err) => {
  console.error("[process-bg-video] FAILED:", err);
  process.exit(1);
});
