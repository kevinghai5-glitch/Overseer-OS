/**
 * Generates app icon and splash screen SVGs for Capacitor/App Store.
 * Run: node scripts/generate-assets.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.join(__dirname, "../assets");

if (!fs.existsSync(assetsDir)) fs.mkdirSync(assetsDir, { recursive: true });

// App Icon SVG (1024x1024) — Dark navy background + gold shield + "O" lettermark
const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
  <!-- Background -->
  <rect width="1024" height="1024" fill="#0B0F1A" rx="230"/>

  <!-- Outer glow ring -->
  <circle cx="512" cy="512" r="380" fill="none" stroke="#F59E0B" stroke-width="3" opacity="0.2"/>
  <circle cx="512" cy="512" r="340" fill="none" stroke="#F59E0B" stroke-width="1.5" opacity="0.1"/>

  <!-- Shield shape -->
  <path d="M512 180 L720 260 L720 480 C720 620 620 720 512 760 C404 720 304 620 304 480 L304 260 Z"
        fill="#0F1628" stroke="#F59E0B" stroke-width="6" opacity="0.95"/>

  <!-- Shield inner highlight -->
  <path d="M512 220 L690 290 L690 480 C690 605 602 698 512 734 C422 698 334 605 334 480 L334 290 Z"
        fill="none" stroke="#F59E0B" stroke-width="2" opacity="0.3"/>

  <!-- Gold "O" lettermark -->
  <text x="512" y="560"
        font-family="system-ui, -apple-system, sans-serif"
        font-weight="900"
        font-size="280"
        fill="#F59E0B"
        text-anchor="middle"
        dominant-baseline="middle"
        letter-spacing="-10">O</text>

  <!-- Small "S" subscript -->
  <text x="640" y="600"
        font-family="system-ui, -apple-system, sans-serif"
        font-weight="700"
        font-size="100"
        fill="#F59E0B"
        text-anchor="middle"
        opacity="0.7">S</text>

  <!-- Corner dots decoration -->
  <circle cx="380" cy="380" r="8" fill="#F59E0B" opacity="0.4"/>
  <circle cx="644" cy="380" r="8" fill="#F59E0B" opacity="0.4"/>
</svg>`;

// Splash Screen SVG (2732x2732 — max required by Apple)
const splashSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="2732" height="2732" viewBox="0 0 2732 2732">
  <!-- Background -->
  <rect width="2732" height="2732" fill="#0B0F1A"/>

  <!-- Subtle grid pattern -->
  <defs>
    <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse" opacity="0.04">
      <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#ffffff" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="2732" height="2732" fill="url(#grid)"/>

  <!-- Glow ring behind logo -->
  <circle cx="1366" cy="1280" r="600" fill="none" stroke="#F59E0B" stroke-width="2" opacity="0.08"/>
  <circle cx="1366" cy="1280" r="500" fill="none" stroke="#F59E0B" stroke-width="1" opacity="0.05"/>

  <!-- Shield -->
  <path d="M1366 880 L1730 1020 L1730 1320 C1730 1560 1580 1710 1366 1770 C1152 1710 1002 1560 1002 1320 L1002 1020 Z"
        fill="#0F1628" stroke="#F59E0B" stroke-width="8" opacity="0.95"/>

  <!-- "O" lettermark -->
  <text x="1366" y="1400"
        font-family="system-ui, -apple-system, sans-serif"
        font-weight="900"
        font-size="440"
        fill="#F59E0B"
        text-anchor="middle"
        dominant-baseline="middle">O</text>

  <!-- App name -->
  <text x="1366" y="1920"
        font-family="system-ui, -apple-system, sans-serif"
        font-weight="800"
        font-size="120"
        fill="#FFFFFF"
        text-anchor="middle"
        letter-spacing="12">OVERSEER OS</text>

  <!-- Tagline -->
  <text x="1366" y="2060"
        font-family="system-ui, -apple-system, sans-serif"
        font-weight="400"
        font-size="64"
        fill="#64748b"
        text-anchor="middle"
        letter-spacing="6">AI-POWERED LIFE OPERATING SYSTEM</text>
</svg>`;

// Write SVG files
fs.writeFileSync(path.join(assetsDir, "icon.svg"), iconSvg);
fs.writeFileSync(path.join(assetsDir, "splash.svg"), splashSvg);

// Also write PNG placeholders (SVG content as PNG via resvg would be needed for final build)
// For now, write the SVGs which @capacitor/assets can use
console.log("✅ Generated assets/icon.svg (1024x1024 equivalent)");
console.log("✅ Generated assets/splash.svg (2732x2732 equivalent)");
console.log("");
console.log("Next steps:");
console.log("  1. Convert SVGs to PNGs: npx resvg assets/icon.svg assets/icon.png");
console.log("  2. Run: npx @capacitor/assets generate");
