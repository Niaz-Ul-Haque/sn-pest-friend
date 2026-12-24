import { globSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { problemsIn } from './copyRules.ts';

const files = process.argv.length > 2 ? process.argv.slice(2) : globSync('content/{pests,areas,guides}/*.ts');
let problemCount = 0;

for (const file of files.filter((name) => !name.endsWith('index.ts'))) {
  const { default: content } = await import(pathToFileURL(file).href);
  for (const problem of problemsIn(content)) {
    problemCount += 1;
    console.log(`${file} ${problem}`);
  }
}
console.log(problemCount ? `${problemCount} problems` : 'Copy is clean');
process.exitCode = problemCount ? 1 : 0;
