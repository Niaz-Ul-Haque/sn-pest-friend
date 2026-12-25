import { globSync } from 'node:fs';
import { basename } from 'node:path';
import { pathToFileURL } from 'node:url';
import { PRICES } from '../lib/quote.ts';
import { problemsIn, quotedPrices } from './copyRules.ts';

const files = process.argv.length > 2 ? process.argv.slice(2) : globSync('content/{pests,areas,guides}/*.ts');
let problemCount = 0;

for (const file of files.filter((name) => !name.endsWith('index.ts'))) {
  const { default: content } = await import(pathToFileURL(file).href);
  const problems = problemsIn(content);
  const startingPrice = (PRICES.apartment as Record<string, number>)[basename(file, '.ts')];
  if (startingPrice) {
    for (const [language, { description }] of Object.entries(content.text as Record<string, { description: string }>)) {
      if (quotedPrices(description).some((price) => price !== startingPrice)) problems.push(`text.${language}.description: starting price is $${startingPrice}`);
    }
  }
  for (const problem of problems) {
    problemCount += 1;
    console.log(`${file} ${problem}`);
  }
}
console.log(problemCount ? `${problemCount} problems` : 'Copy is clean');
process.exitCode = problemCount ? 1 : 0;
