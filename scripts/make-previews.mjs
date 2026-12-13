#!/usr/bin/env node
/**
 * Hover previews: short muted loops, public/projects/<slug>/preview.mp4.
 *
 * Previews are never staged. Four are cut from recordings the case studies
 * already carry; two are screen recordings of the real instruments, driven by
 * Playwright and cropped to the instrument. Each is about six seconds, 640 px
 * wide, with no audio, so the file a visitor pulls on hover is a few hundred
 * kilobytes at most and nothing downloads before they do.
 *
 *   pnpm build
 *   node scripts/serve-static.mjs --port 4199 &
 *   CHROME=/path/to/chrome node scripts/make-previews.mjs --base http://localhost:4199
 *
 * `--base` is optional; without it only the file-based previews are rebuilt.
 * Requires `ffmpeg` on PATH.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { chromium } from "@playwright/test";

const PUBLIC = path.join(process.cwd(), "public");
const SECONDS = 6;

const baseArg = process.argv.indexOf("--base");
const base = baseArg > -1 ? process.argv[baseArg + 1] : null;

/** Previews cut from recordings already in the repo. */
const FILES = {
  "blaze-and-heat": "projects/blaze-and-heat/gameplay.mp4",
  "super-gold-hunters": "projects/super-gold-hunters/gameplay.mp4",
  demostack: "projects/demostack/loop.mp4",
  "cuda-mppi-controller": "projects/cuda-mppi-controller/swingup.mp4",
};

function encode(slug, input, filter) {
  const out = path.join(PUBLIC, "projects", slug, "preview.mp4");
  execFileSync(
    "ffmpeg",
    [
      "-v",
      "error",
      "-y",
      "-i",
      input,
      "-t",
      String(SECONDS),
      "-an",
      "-vf",
      `${filter ? `${filter},` : ""}scale=640:-2`,
      "-c:v",
      "libx264",
      "-preset",
      "slow",
      "-crf",
      "30",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
      out,
    ],
    { stdio: "inherit" },
  );
  const kb = (fs.statSync(out).size / 1024).toFixed(0);
  console.log(`${slug.padEnd(22)} ${kb} kB`);
}

for (const [slug, from] of Object.entries(FILES)) {
  encode(slug, path.join(PUBLIC, from));
}

/**
 * Instruments, recorded live. `act` drives the page for the recording;
 * `crop` is the instrument's rectangle in the 1280x1500 viewport.
 */
const RECORDINGS = {
  electrons: {
    path: "/projects/electrons/lab",
    crop: "crop=1120:630:80:405",
    act: async (page) => {
      await page.getByRole("button", { name: /guided tour/i }).click();
      await page.waitForTimeout(SECONDS * 1000 + 1500);
    },
  },
  "bits-to-messages": {
    path: "/projects/bits-to-messages/lab?level=04",
    crop: "crop=1120:630:80:850",
    act: async (page) => {
      const slider = page.locator('input[type="range"]').first();
      const [min, max] = await slider.evaluate((el) => [
        Number(el.min),
        Number(el.max),
      ]);
      // Sweep the receiver detune from one end to the other and back, so the
      // sample points visibly walk across the waveform.
      const steps = 40;
      for (let i = 0; i <= steps; i++) {
        const t = i <= steps / 2 ? i / (steps / 2) : 2 - i / (steps / 2);
        const value = (min + (max - min) * t).toFixed(2);
        // A range input is not "editable" to fill(), and React tracks the
        // value itself, so go through the native setter and fire `input`.
        await slider.evaluate((el, v) => {
          const set = Object.getOwnPropertyDescriptor(
            HTMLInputElement.prototype,
            "value",
          ).set;
          set.call(el, v);
          el.dispatchEvent(new Event("input", { bubbles: true }));
        }, value);
        await page.waitForTimeout(150);
      }
    },
  },
  "cpu-xray": {
    path: "/projects/cpu-xray/lab",
    crop: "crop=1120:630:80:620",
    act: async (page) => {
      for (const id of [
        "false_sharing",
        "branch_threshold",
        "pointer_chase",
        "matmul_naive_vs_tiled",
        "aos_vs_soa",
      ]) {
        await page.waitForTimeout(1100);
        await page.getByRole("button", { name: id }).click();
      }
      for (let i = 0; i < 6; i++) {
        await page.getByRole("button", { name: "Next trace event" }).click();
        await page.waitForTimeout(180);
      }
    },
  },
};

if (base) {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME,
    args: ["--no-sandbox"],
  });
  for (const [slug, rec] of Object.entries(RECORDINGS)) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "preview-"));
    const ctx = await browser.newContext({
      viewport: { width: 1280, height: 1500 },
      colorScheme: "dark",
      recordVideo: { dir, size: { width: 1280, height: 1500 } },
    });
    const page = await ctx.newPage();
    await page.goto(base + rec.path, { waitUntil: "networkidle" });
    await page.waitForTimeout(600);
    await rec.act(page);
    await ctx.close(); // flushes the video
    const [webm] = fs.readdirSync(dir).filter((f) => f.endsWith(".webm"));
    // Skip the first second: the page is still settling when recording starts.
    encode(
      slug,
      path.join(dir, webm),
      `trim=start=1,setpts=PTS-STARTPTS,${rec.crop}`,
    );
  }
  await browser.close();
} else {
  console.log("no --base given: skipped the instrument recordings");
}
