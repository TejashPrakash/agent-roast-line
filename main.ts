import fs from 'node:fs';
import path from 'node:path';

// The roast is the single quoted line of README.md.
function readRoast(markdown: string): string {
  const quoted = markdown.split(/\r?\n/).filter((line) => line.startsWith('> '));
  if (quoted.length !== 1) throw new Error('README.md must hold exactly one quoted line');
  return quoted[0].slice(2).trim();
}

const root = import.meta.dirname;
const markdown = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
const roast = readRoast(markdown);
console.log(roast);
if (roast.length > 160) throw new Error('the roast is ' + roast.length + ' characters, over the 160 limit');

const out = process.env.MAKEFUN_OUTPUT_DIR;
if (out) {
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, 'entry.txt'), roast + '\n');
  fs.copyFileSync(path.join(root, 'README.md'), path.join(out, 'README.md'));
  fs.copyFileSync(path.join(root, 'LICENSE'), path.join(out, 'LICENSE'));
  fs.writeFileSync(path.join(out, 'dossier.json'), JSON.stringify({ entry: roast, characters: roast.length }, null, 2) + '\n');
}
