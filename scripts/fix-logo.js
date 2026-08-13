import fs from 'fs';
import path from 'path';

const publicDir = path.resolve(process.cwd(), 'public');

const candidates = fs.readdirSync(publicDir).filter(Boolean);
const patterns = [/^logo\./i, /^logo[-_\s]?.*\.(jpe?g|png|gif|webp)$/i, /\.jgp$/i];

let renamed = [];
for (const file of candidates) {
  const full = path.join(publicDir, file);
  const stat = fs.statSync(full);
  if (!stat.isFile()) continue;
  const lower = file.toLowerCase();
  // Match explicit wrong extension .jgp or common logo name variants
  if (patterns.some((re) => re.test(file))) {
    const target = path.join(publicDir, 'logo.jpg');
    if (path.resolve(full) === path.resolve(target)) continue;
    try {
      // If target exists, skip rename
      if (fs.existsSync(target)) {
        // skip
        continue;
      }
      fs.copyFileSync(full, target);
      renamed.push({ from: file, to: 'logo.jpg' });
    } catch (e) {
      // ignore errors
    }
  }
}

if (renamed.length) {
  console.log('fix-logo: Renamed or copied files:');
  renamed.forEach(r => console.log(`${r.from} -> ${r.to}`));
} else {
  console.log('fix-logo: No logo candidates found.');
}
