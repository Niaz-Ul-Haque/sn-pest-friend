import { globSync } from 'node:fs';

const SITE_URL = 'https://www.silvernestpestcontrol.com';
const [keyFile] = globSync('public/*.txt').filter((file) => /[0-9a-f]{32}\.txt$/.test(file));
const key = /([0-9a-f]{32})\.txt$/.exec(keyFile)![1];

const sitemap = await (await fetch(`${SITE_URL}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map(([, url]) => url);
const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE_URL).host, key, keyLocation: `${SITE_URL}/${key}.txt`, urlList }),
});
console.log(`${urlList.length} addresses sent, answer ${response.status} ${response.statusText}`);
process.exitCode = response.ok ? 0 : 1;
