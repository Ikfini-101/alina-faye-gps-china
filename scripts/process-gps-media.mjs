import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT_MEDIA = path.resolve("..");
const OUT_BASE = path.resolve("src/images/gps");

const DIRS = {
  brand: path.join(OUT_BASE, "brand"),
  alina: path.join(OUT_BASE, "alina"),
  vehicules: path.join(OUT_BASE, "vehicules"),
  boulangerie: path.join(OUT_BASE, "boulangerie"),
  machines: path.join(OUT_BASE, "machines"),
  emballage: path.join(OUT_BASE, "emballage"),
};

for (const dir of Object.values(DIRS)) {
  fs.mkdirSync(dir, { recursive: true });
}

function srcFile(id) {
  const full = path.join(ROOT_MEDIA, `WhatsApp Image 2026-12-30 at ${id}.jpeg`);
  if (!fs.existsSync(full)) {
    throw new Error(`Source image missing: ${full}`);
  }
  return full;
}

function makePlateSvg(width, height) {
  const rx = Math.max(4, Math.min(8, Math.round(Math.min(width, height) * 0.08)));
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <rect x="0" y="0" width="${width}" height="${height}" rx="${rx}" fill="#1B1F23" stroke="#2D333B" stroke-width="2"/>
    </svg>`,
  );
}

function makeSolidSvg(width, height, color = "#FFFFFF") {
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <rect x="0" y="0" width="${width}" height="${height}" fill="${color}"/>
    </svg>`,
  );
}

async function processPhoto({
  id,
  outDir,
  outName,
  crop = null,
  plates = [],
  blurs = [],
  solids = [],
  maxWidth = 1200,
  quality = 82,
}) {
  // First normalize to raw buffer (apply optional crop)
  let base = sharp(srcFile(id)).rotate();
  if (crop) {
    base = base.extract(crop);
  }
  const { data: baseBuf, info: baseInfo } = await base
    .png()
    .toBuffer({ resolveWithObject: true });

  const composites = [];

  for (const b of blurs) {
    const patch = {
      left: Math.max(0, b.left),
      top: Math.max(0, b.top),
      width: Math.min(b.width, baseInfo.width - Math.max(0, b.left)),
      height: Math.min(b.height, baseInfo.height - Math.max(0, b.top)),
    };
    const blurred = await sharp(baseBuf)
      .extract(patch)
      .blur(b.sigma ?? 18)
      .toBuffer();
    composites.push({ input: blurred, left: patch.left, top: patch.top });
  }

  for (const p of plates) {
    composites.push({
      input: makePlateSvg(p.width, p.height),
      left: p.left,
      top: p.top,
    });
  }

  for (const s of solids) {
    composites.push({
      input: makeSolidSvg(s.width, s.height, s.color ?? "#FFFFFF"),
      left: s.left,
      top: s.top,
    });
  }

  let pipeline = sharp(baseBuf);
  if (composites.length > 0) {
    pipeline = pipeline.composite(composites);
  }
  if (baseInfo.width > maxWidth) {
    pipeline = pipeline.resize({ width: maxWidth, withoutEnlargement: true });
  }

  const outPath = path.join(outDir, outName);
  const info = await pipeline.webp({ quality }).toFile(outPath);
  console.log(`OK ${path.relative(process.cwd(), outPath)} (${info.width}x${info.height}, ${Math.round(info.size / 1024)}KB)`);
}

async function processLogoCutout() {
  const inputPath = srcFile("02.32.02");
  // Extract region around the logo, excluding phone status bar and bottom gallery strip
  const { data, info } = await sharp(inputPath)
    .extract({ left: 32, top: 315, width: 424, height: 300 })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const out = Buffer.alloc(data.length);

  for (let y = 0; y < height; y++) {
    // Average 8 edge pixels on left and 8 on right to model the wall gradient per row
    let lr = 0, lg = 0, lb = 0;
    let rr = 0, rg = 0, rb = 0;
    const sampleN = 8;
    for (let sx = 0; sx < sampleN; sx++) {
      const li = (y * width + sx) * channels;
      lr += data[li];
      lg += data[li + 1];
      lb += data[li + 2];

      const ri = (y * width + (width - 1 - sx)) * channels;
      rr += data[ri];
      rg += data[ri + 1];
      rb += data[ri + 2];
    }
    lr /= sampleN; lg /= sampleN; lb /= sampleN;
    rr /= sampleN; rg /= sampleN; rb /= sampleN;

    for (let x = 0; x < width; x++) {
      const t = x / Math.max(1, width - 1);
      const bgR = lr + (rr - lr) * t;
      const bgG = lg + (rg - lg) * t;
      const bgB = lb + (rb - lb) * t;

      const idx = (y * width + x) * channels;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      const dr = r - bgR;
      const dg = g - bgG;
      const db = b - bgB;
      const dist = Math.sqrt(dr * dr + dg * dg + db * db);
      const chroma = Math.max(r, g, b) - Math.min(r, g, b);
      const score = dist + 1.8 * chroma;

      let alpha;
      let outR = r;
      let outG = g;
      let outB = b;

      if (score <= 55) {
        alpha = 0;
      } else if (score < 95) {
        const aNorm = (score - 55) / 40;
        alpha = Math.round(aNorm * 255);
        // Decontaminate edge pixels from wall color
        const safeA = Math.max(aNorm, 0.25);
        outR = Math.min(255, Math.max(0, Math.round((r - bgR * (1 - aNorm)) / safeA)));
        outG = Math.min(255, Math.max(0, Math.round((g - bgG * (1 - aNorm)) / safeA)));
        outB = Math.min(255, Math.max(0, Math.round((b - bgB * (1 - aNorm)) / safeA)));
      } else {
        alpha = 255;
      }

      out[idx] = outR;
      out[idx + 1] = outG;
      out[idx + 2] = outB;
      out[idx + 3] = alpha;
    }
  }

  // Trim transparent edges and add uniform 8px transparent padding
  const trimmedBuf = await sharp(out, { raw: { width, height, channels: 4 } })
    .trim({ threshold: 5 })
    .extend({
      top: 8,
      bottom: 8,
      left: 8,
      right: 8,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  // Upscale cleanly 2x for sharp Retina rendering
  const meta = await sharp(trimmedBuf).metadata();
  const logoPngPath = path.join(DIRS.brand, "logo-gps-provisoire.png");
  const logoWebpPath = path.join(DIRS.brand, "logo-gps-provisoire.webp");

  const finalLogoBuf = await sharp(trimmedBuf)
    .resize({ width: (meta.width || 360) * 2, kernel: sharp.kernel.lanczos3 })
    .png()
    .toBuffer();

  await sharp(finalLogoBuf).toFile(logoPngPath);
  await sharp(finalLogoBuf).webp({ quality: 90, alphaQuality: 95 }).toFile(logoWebpPath);

  const fInfo = await sharp(logoPngPath).metadata();
  console.log(`OK logo-gps-provisoire.png (${fInfo.width}x${fInfo.height})`);

  // Regenerate social.png (1200x630) featuring the real cutout GPS logo on #F7F6F2 card
  const logoDataUri = `data:image/png;base64,${finalLogoBuf.toString("base64")}`;
  const ogSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="#F7F6F2"/>
    <rect x="0" y="0" width="1200" height="18" fill="#1D3D25"/>
    <rect x="0" y="612" width="1200" height="18" fill="#1D3D25"/>
    <rect x="44" y="44" width="1112" height="542" rx="28" fill="#FFFFFF" stroke="#E5E2D9" stroke-width="2"/>
    <rect x="44" y="44" width="14" height="542" rx="6" fill="#C9A44C"/>
    <image href="${logoDataUri}" x="96" y="130" width="440" height="310" preserveAspectRatio="xMidYMid meet"/>
    <line x1="576" y1="140" x2="576" y2="490" stroke="#E5E2D9" stroke-width="2"/>
    <text x="616" y="218" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="700" letter-spacing="2" fill="#1D3D25">GUANGZHOU · DAKAR</text>
    <text x="616" y="278" font-family="Arial, Helvetica, sans-serif" font-size="40" font-weight="700" fill="#141A15">Global Partner</text>
    <text x="616" y="328" font-family="Arial, Helvetica, sans-serif" font-size="40" font-weight="700" fill="#141A15">Services</text>
    <rect x="616" y="352" width="96" height="5" rx="2.5" fill="#C9A44C"/>
    <text x="616" y="402" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="400" fill="#374151">Vous achetez, nous sécurisons,</text>
    <text x="616" y="436" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="400" fill="#374151">nous expédions.</text>
    <text x="616" y="492" font-family="Arial, Helvetica, sans-serif" font-size="19" font-weight="700" fill="#1D3D25">WhatsApp : +221 77 746 40 84</text>
  </svg>`);

  const socialPath = path.resolve("src/images/social.png");
  await sharp(ogSvg).resize(1200, 630).png().toFile(socialPath);
  console.log("OK src/images/social.png (1200x630)");
}

// 1. Logo cutout + OG banner
await processLogoCutout();

// 2. Portraits Alina
await processPhoto({ id: "02.32.06", outDir: DIRS.alina, outName: "alina-portrait-1.webp" });
await processPhoto({ id: "02.32.07", outDir: DIRS.alina, outName: "alina-portrait-2.webp" });
await processPhoto({ id: "02.31.53", outDir: DIRS.alina, outName: "alina-conference.webp" });

// 3. Vehicules (26 photos)
const vehicules = [
  // Haval gris (supports vides)
  { id: "02.31.58", outName: "haval-gris-1.webp" },
  { id: "02.31.59", outName: "haval-gris-2.webp" },
  { id: "02.31.54", outName: "haval-gris-3.webp" },
  // Jetour noir
  {
    id: "02.37.53",
    outName: "jetour-noir-1.webp",
    plates: [{ left: 905, top: 470, width: 112, height: 86 }],
  },
  { id: "02.37.53 (1)", outName: "jetour-noir-2.webp" },
  {
    id: "02.37.55",
    outName: "jetour-noir-3.webp",
    plates: [{ left: 446, top: 502, width: 208, height: 78 }],
  },
  // Changan gris
  { id: "02.37.32", outName: "changan-gris-1.webp" },
  {
    id: "02.37.33",
    outName: "changan-gris-2.webp",
    blurs: [{ left: 94, top: 238, width: 42, height: 50, sigma: 16 }],
  },
  {
    id: "02.37.35 (1)",
    outName: "changan-gris-3.webp",
    blurs: [
      { left: 162, top: 145, width: 228, height: 65, sigma: 20 },
      { left: 80, top: 300, width: 68, height: 46, sigma: 16 },
    ],
  },
  // Avatr blanc
  { id: "02.37.29 (1)", outName: "avatr-blanc-1.webp" },
  {
    id: "02.37.26",
    outName: "avatr-blanc-2.webp",
    plates: [{ left: 750, top: 346, width: 168, height: 68 }],
  },
  {
    id: "02.37.30",
    outName: "avatr-blanc-3.webp",
    plates: [{ left: 440, top: 408, width: 218, height: 82 }],
  },
  // Chery bleu (supports vierges)
  { id: "02.37.31", outName: "chery-bleu-1.webp" },
  { id: "02.37.31 (1)", outName: "chery-bleu-2.webp" },
  // Landwind vert (supports vides)
  { id: "02.37.37", outName: "landwind-vert-1.webp" },
  { id: "02.37.42", outName: "landwind-vert-2.webp" },
  { id: "02.37.42 (1)", outName: "landwind-vert-3.webp" },
  // Peugeot brun
  {
    id: "02.37.17",
    outName: "peugeot-brun-1.webp",
    blurs: [
      { left: 142, top: 246, width: 50, height: 44, sigma: 14 },
      { left: 780, top: 186, width: 60, height: 40, sigma: 14 },
    ],
  },
  {
    id: "02.37.18",
    outName: "peugeot-brun-2.webp",
    plates: [{ left: 140, top: 528, width: 136, height: 90 }],
  },
  {
    id: "02.37.37 (1)",
    outName: "peugeot-brun-3.webp",
    plates: [{ left: 725, top: 542, width: 168, height: 90 }],
  },
  // SUV 4x4 bleu (modèle à confirmer)
  {
    id: "02.37.36",
    outName: "suv-4x4-bleu-1.webp",
    plates: [{ left: 124, top: 488, width: 146, height: 106 }],
  },
  {
    id: "02.37.40 (1)",
    outName: "suv-4x4-bleu-2.webp",
    plates: [{ left: 748, top: 520, width: 116, height: 74 }],
    blurs: [{ left: 0, top: 368, width: 52, height: 48, sigma: 16 }],
  },
  {
    id: "02.37.48 (1)",
    outName: "suv-4x4-bleu-3.webp",
    plates: [{ left: 432, top: 528, width: 252, height: 94 }],
    blurs: [{ left: 1038, top: 266, width: 42, height: 42, sigma: 16 }],
  },
  // Quads
  { id: "02.37.45 (1)", outName: "quad-rouge-1.webp" },
  { id: "02.37.46", outName: "quad-bleu-2.webp" },
  { id: "02.37.47", outName: "quad-orange-3.webp" },
];

for (const v of vehicules) {
  await processPhoto({ ...v, outDir: DIRS.vehicules });
}

// 4. Boulangerie & food-truck
await processPhoto({
  id: "02.37.48",
  outDir: DIRS.boulangerie,
  outName: "laminoir-1.webp",
  blurs: [{ left: 952, top: 0, width: 102, height: 122, sigma: 28 }],
});
await processPhoto({ id: "02.37.49 (1)", outDir: DIRS.boulangerie, outName: "faconneuses-2.webp" });
await processPhoto({ id: "02.37.50", outDir: DIRS.boulangerie, outName: "four-rotatif-3.webp" });
await processPhoto({ id: "02.37.51", outDir: DIRS.boulangerie, outName: "fours-etages-4.webp" });
await processPhoto({ id: "02.37.52", outDir: DIRS.boulangerie, outName: "food-truck-1.webp" });
await processPhoto({ id: "02.37.54", outDir: DIRS.boulangerie, outName: "food-truck-2.webp" });

// 5. Machine industrielle
await processPhoto({
  id: "02.37.51 (1)",
  outDir: DIRS.machines,
  outName: "machine-usine-1.webp",
  crop: { left: 0, top: 0, width: 810, height: 1012 },
});

// 6. Emballage / Gobelets (suppression codes usine + marque/téléphone tiers)
await processPhoto({
  id: "02.32.02 (1)",
  outDir: DIRS.emballage,
  outName: "gobelet-cafe-brun-1.webp",
  solids: [
    { left: 0, top: 0, width: 996, height: 78, color: "#FFFFFF" },
    { left: 365, top: 493, width: 252, height: 27, color: "#FFFFFF" },
  ],
});
await processPhoto({
  id: "02.32.03",
  outDir: DIRS.emballage,
  outName: "gobelet-cafe-bleu-2.webp",
  solids: [
    { left: 0, top: 0, width: 950, height: 55, color: "#FFFFFF" },
    { left: 350, top: 404, width: 248, height: 25, color: "#FFFFFF" },
  ],
});
await processPhoto({
  id: "02.32.04",
  outDir: DIRS.emballage,
  outName: "gobelet-motifs-3.webp",
  solids: [{ left: 460, top: 0, width: 513, height: 54, color: "#FFFFFF" }],
});
await processPhoto({
  id: "02.32.05 (1)",
  outDir: DIRS.emballage,
  outName: "gobelet-espresso-4.webp",
  crop: { left: 0, top: 16, width: 1080, height: 498 },
});

console.log("ALL_GPS_MEDIA_PROCESSED_OK");
