import { globSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { basename, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ADDED_LANGUAGES } from '../lib/locales.ts';
import { startingPrice } from '../lib/quote.ts';
import { problemsIn, quotedPrices, textsIn } from './copyRules.ts';

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (!/^(@|\.\.?)\//.test(specifier) || specifier.endsWith('.ts')) return nextResolve(specifier, context);
    return nextResolve(specifier.startsWith('@/') ? pathToFileURL(resolve(`${specifier.slice(2)}.ts`)).href : `${specifier}.ts`, context);
  },
});

const files = process.argv.length > 2 ? process.argv.slice(2) : globSync('content/**/*.ts');
let problemCount = 0;

for (const file of files.filter((name) => !/[\\/](index|slugs|types)\.ts$/.test(name))) {
  const addedLanguage = ADDED_LANGUAGES.find((language) => /translations[\\/]/.test(file) && basename(file, '.ts') === language);
  const { default: content, ...namedContent } = await import(pathToFileURL(file).href);
  const problems = [content, ...Object.values(namedContent)].flatMap((value) => problemsIn(value, addedLanguage));
  for (const [path, text] of textsIn(content?.text)) {
    const pests = [basename(file, '.ts'), content?.photo, ...[...text.matchAll(/\]\(pest\/([^)]+)\)/g)].map(([, pest]) => pest)];
    const allowed = pests.map(startingPrice).filter(Boolean);
    const wrongPrice = allowed.length > 0 && quotedPrices(text).find((price) => !allowed.includes(price));
    if (wrongPrice) problems.push(`text.${path.join('.')}: $${wrongPrice} is not a price for ${pests.join(', ')}`);
  }
  for (const problem of problems) {
    problemCount += 1;
    console.log(`${file} ${problem}`);
  }
}
console.log(problemCount ? `${problemCount} problems` : 'Copy is clean');
process.exitCode = problemCount ? 1 : 0;
