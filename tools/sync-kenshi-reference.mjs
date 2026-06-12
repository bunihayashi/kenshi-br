import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const CHUNK_URL = 'https://www.kenshimap.com/_next/static/chunks/app/page-1e0aeb3aa0570e7d.js';
const OUTPUT_FILE = resolve(process.cwd(), 'kenshi-reference-data.js');

function extractReferenceData(chunkSource) {
  const match = chunkSource.match(/JSON\.parse\('([\s\S]*?)'\)/);

  if (!match) {
    throw new Error('Unable to find the embedded reference payload in the Kenshi Map chunk.');
  }

  // The remote app stores the payload as a JavaScript string passed into JSON.parse.
  const data = Function(`return ${match[0]};`)();

  if (!data?.Y || !data?.U) {
    throw new Error('The extracted Kenshi Map payload is missing points or regions.');
  }

  return {
    points: data.Y,
    regions: data.U
  };
}

async function main() {
  const response = await fetch(CHUNK_URL);

  if (!response.ok) {
    throw new Error(`Failed to fetch Kenshi reference data: ${response.status} ${response.statusText}`);
  }

  const chunkSource = await response.text();
  const referenceData = extractReferenceData(chunkSource);
  const output = `window.KENSHI_REFERENCE_DATA = ${JSON.stringify(referenceData, null, 2)};\n`;

  await writeFile(OUTPUT_FILE, output, 'utf8');

  const pointCount = Object.keys(referenceData.points).length;
  const regionCount = Object.keys(referenceData.regions).length;

  console.log(`Saved ${pointCount} points and ${regionCount} regions to ${OUTPUT_FILE}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
