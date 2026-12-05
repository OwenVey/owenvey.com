// Renders scripts/og-image.html to public/og.jpg with headless Chrome, then compresses it.
// Usage: vp run og   (set CHROME=/path/to/chrome if Chrome isn't in the usual macOS spot)
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const html = fileURLToPath(new URL('og-image.html', import.meta.url));
const out = fileURLToPath(new URL('../public/og.jpg', import.meta.url));
const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const dir = mkdtempSync(join(tmpdir(), 'og-'));
const png = join(dir, 'og.png');
try {
  execFileSync(
    chrome,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--allow-file-access-from-files',
      '--force-device-scale-factor=1',
      '--window-size=1200,630',
      // gives the web fonts time to load before the screenshot
      '--virtual-time-budget=5000',
      `--screenshot=${png}`,
      `file://${html}`,
    ],
    { stdio: 'ignore' },
  );
  await sharp(png).jpeg({ quality: 86, progressive: true, mozjpeg: true }).toFile(out);
} finally {
  rmSync(dir, { recursive: true, force: true });
}

const kb = Math.round(statSync(out).size / 1024);
console.log(`public/og.jpg written (${kb} KB)`);
// WhatsApp skips preview images over about 300 KB
if (kb > 300) console.warn("Over 300 KB: WhatsApp won't show it. Lower the JPEG quality.");
