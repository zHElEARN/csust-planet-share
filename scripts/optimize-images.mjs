#!/usr/bin/env node

import path from "node:path";
import { mkdir, readdir, rm, stat } from "node:fs/promises";
import sharp from "sharp";

const projectRoot = path.resolve(import.meta.dirname, "..");

const targets = {
  apple: {
    dir: "Apple",
    presets: {
      "Family.png": { width: 2048 },
      "AppIcon.png": { width: 640, height: 640 },
      "iPhone/*.png": { width: 1120 },
      "iPhone Duo/*.png": { width: 1920, height: 1920 },
      "iPad/*.png": { width: 1920 },
      "Mac/*.png": { width: 1920 },
    },
  },
  android: {
    dir: "Android",
    presets: {
      "Phone/*.png": { width: 1120 },
      "Tablet/*.png": { width: 1920 },
    },
  },
};

const args = process.argv.slice(2);
const targetName = args.find((arg) => !arg.startsWith("-"));
const config = targetName ? targets[targetName] : null;
const shouldClean = args.includes("--clean");

if (!config) {
  console.error(`Usage: node scripts/optimize-images.mjs <${Object.keys(targets).join("|")}> [--clean]`);
  process.exit(1);
}

const sourceRoot = path.join(projectRoot, "assets", config.dir);
const outputRoot = path.join(projectRoot, "src/assets", config.dir);

function matchPreset(relativePath) {
  if (config.presets[relativePath]) {
    return config.presets[relativePath];
  }
  const segments = relativePath.split(path.sep);
  return segments.length === 2 ? (config.presets[`${segments[0]}/*.png`] ?? null) : null;
}

async function walkFiles(rootDir) {
  const entries = await readdir(rootDir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((entry) => {
      const fullPath = path.join(rootDir, entry.name);
      return entry.isDirectory() ? walkFiles(fullPath) : [fullPath];
    }),
  );
  return files.flat();
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB"];
  let value = bytes / 1024;
  let unitIndex = 0;
  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }
  return `${value.toFixed(2)} ${units[unitIndex]}`;
}

async function optimizeImage(sourcePath) {
  const relativePath = path.relative(sourceRoot, sourcePath);
  const preset = matchPreset(relativePath);
  if (!preset) return null;

  const outputPath = path.join(outputRoot, relativePath.replace(/\.png$/i, ".webp"));
  await mkdir(path.dirname(outputPath), { recursive: true });

  const image = sharp(sourcePath, { animated: false });
  const metadata = await image.metadata();

  await image
    .resize({ width: preset.width, height: preset.height, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 92, effort: 6 })
    .toFile(outputPath);

  const [sourceStats, outputStats] = await Promise.all([stat(sourcePath), stat(outputPath)]);

  return {
    relativePath,
    sourceSize: sourceStats.size,
    outputSize: outputStats.size,
    sourceWidth: metadata.width ?? 0,
    sourceHeight: metadata.height ?? 0,
    targetWidth: preset.width ?? metadata.width ?? 0,
    targetHeight: preset.height,
  };
}

if (shouldClean) {
  await rm(outputRoot, { recursive: true, force: true });
}

const sourceFiles = (await walkFiles(sourceRoot)).filter((file) => file.toLowerCase().endsWith(".png")).sort((a, b) => a.localeCompare(b));
const results = [];
for (const sourcePath of sourceFiles) {
  const result = await optimizeImage(sourcePath);
  if (result) results.push(result);
}

const totalSourceSize = results.reduce((sum, item) => sum + item.sourceSize, 0);
const totalOutputSize = results.reduce((sum, item) => sum + item.outputSize, 0);

console.log(`Optimized ${results.length} images into ${path.relative(projectRoot, outputRoot)}`);
for (const item of results) {
  const savingBytes = item.sourceSize - item.outputSize;
  const savingRate = item.sourceSize ? (savingBytes / item.sourceSize) * 100 : 0;
  const targetLabel = item.targetHeight ? `${item.targetWidth}x${item.targetHeight}` : `${item.targetWidth}`;
  console.log([item.relativePath, `${item.sourceWidth}x${item.sourceHeight} -> <=${targetLabel}`, `${formatBytes(item.sourceSize)} -> ${formatBytes(item.outputSize)}`, `saved ${formatBytes(savingBytes)} (${savingRate.toFixed(1)}%)`].join(" | "));
}
console.log(`Total: ${formatBytes(totalSourceSize)} -> ${formatBytes(totalOutputSize)} (saved ${formatBytes(totalSourceSize - totalOutputSize)})`);
