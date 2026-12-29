// Compose the LinkedIn crop from the same outlined lettering as the GitHub header.
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');

const asset = file => path.resolve(__dirname, '../../assets', file);
const source = asset('linkedin-cover.svg');

function compose() {
  const header = fs.readFileSync(asset('header.svg'), 'utf8');
  const mark = fs.readFileSync(path.join(__dirname, 'monogram.svg'), 'utf8')
    .match(/<svg[^>]*>([\s\S]+)<\/svg>/)?.[1];
  const [name, role] = header.match(/<g fill="[^"]+">[\s\S]*?<\/g>/g) || [];
  if (!mark || !name || !role) throw Error('Missing monogram or lettering');

  const arcs = Array.from({ length: 29 }, (_, i) =>
    `  <path d="M ${-180 + 12*i} -25 C ${420 + 15*i} 100 ${80 + 18*i} 310 ${440 + 18*i} 430"/>`
  ).join('\n');

  // LinkedIn's profile photo overlaps most of the left side on narrow screens.
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1584" height="396" viewBox="0 0 1584 396">
<title>${header.match(/<title[^>]*>(.*?)<\/title>/)[1]}</title>
<defs>
  <linearGradient id="bg">
    <stop stop-color="#183538"/><stop offset=".44" stop-color="#10161c"/>
  </linearGradient>
  <linearGradient id="ink" gradientUnits="userSpaceOnUse" x1="0" x2="900">
    <stop stop-color="#8ddbc8" stop-opacity=".32"/><stop offset="1" stop-color="#8ddbc8" stop-opacity="0"/>
  </linearGradient>
</defs>
<rect width="1584" height="396" fill="url(#bg)"/>
<g id="curves" fill="none" stroke="url(#ink)" stroke-width="1.5">
${arcs}
</g>
<g id="monogram" transform="translate(1166 61) scale(1.56)">${mark}</g>
<g id="name" transform="translate(828 184) scale(.725)">${name}</g>
<g id="role" transform="translate(778 164) scale(.985)">${role}</g>
</svg>\n`;
}

async function main() {
  if (!process.argv.includes('--render-only')) fs.writeFileSync(source, compose());
  await sharp(fs.readFileSync(source), { density: 216 })
    .resize(1584, 396).png().toFile(asset('linkedin-cover.png'));
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
