import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';

const origin = 'http://127.0.0.1:3310';
const canonical = 'https://dineshpatel.dpdns.org/';
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', '3310'], { stdio: 'inherit' });
const check = async (path, status = 200, headers = {}) => {
  const result = await fetch(origin + path, { headers, redirect: 'manual' });
  assert.equal(result.status, status, path);
  return result;
};

try {
  let ready = false;
  for (let i = 0; i < 80; i++) {
    try { if ((await fetch(origin)).ok) { ready = true; break; } } catch {}
    await new Promise(r => setTimeout(r, 250));
  }
  assert.ok(ready, 'Production server ready');
  const html = await (await check('/', 200, { 'User-Agent': 'Googlebot' })).text();
  assert.match(html, /<title>Dinesh Patel/);
  assert.match(html, /<meta name="description" content="[^"]+"/);
  assert.equal(new URL(html.match(/<link rel="canonical" href="([^"]+)"/)[1]).href, canonical);
  assert.equal([...html.matchAll(/<h1(?:\s|>)/g)].length, 1);
  assert.match(html, /<h1>Dinesh <span>Patel<\/span><\/h1>/);
  assert.match(html, /Policy Document RAG/);
  assert.match(html, /AI Email Classifier/);
  const scripts = [...html.matchAll(/<script(?=[^>]*type="application\/ld\+json")[^>]*>([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length, 1);
  const graph = JSON.parse(scripts[0][1])['@graph'];
  const person = graph.find(x => x['@type'] === 'Person');
  const page = graph.find(x => x['@type'] === 'ProfilePage');
  assert.equal(person.name, 'Dinesh Patel');
  assert.equal(person.url, canonical);
  assert.equal(person.mainEntityOfPage['@id'], page['@id']);
  assert.equal(page.mainEntity['@id'], person['@id']);
  assert.equal(page.mentions.length, 15);
  assert.ok(person.affiliation && !person.alumniOf);
  assert.match(html, /property="og:image" content="https:\/\/dineshpatel\.dpdns\.org\/opengraph-image[^"]*"/);
  assert.match(html, /name="twitter:card" content="summary_large_image"/);
  const articles = [...html.matchAll(/<article[^>]*class="project-card[^"]*"[^>]*>/g)];
  assert.equal(articles.length, 15);
  assert.ok(articles.every(([tag]) => !/opacity:\s*0(?:[;"])/.test(tag)), 'Projects visible without hydration');
  console.log('PASS: raw HTML metadata, one H1, project text, JSON-LD and social tags');
  const robots = await (await check('/robots.txt')).text();
  for (const agent of ['Googlebot', 'bingbot', 'OAI-SearchBot']) {
    assert.equal(await (await check('/robots.txt', 200, {'User-Agent': agent})).text(), robots);
  }
  assert.match(robots, /User-Agent: \*/i);
  assert.match(robots, /Allow: \//i);
  assert.doesNotMatch(robots, /Disallow:\s*\/_next/i);
  assert.match(robots, /Sitemap: https:\/\/dineshpatel\.dpdns\.org\/sitemap\.xml/i);
  const xml = await (await check('/sitemap.xml')).text();
  assert.match(xml, /<loc>https:\/\/dineshpatel\.dpdns\.org\/<\/loc>/);
  assert.match(await (await check('/llms.txt')).text(), /Dinesh Patel/);
  assert.match(await (await check('/ai.txt')).text(), /llms\.txt/);
  const og = await check('/opengraph-image');
  assert.match(og.headers.get('content-type') || '', /image\/png/);
  const png = Buffer.from(await og.arrayBuffer());
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);
  await check('/images/dinesh-profile.png');
  await check('/resume.pdf');
  const asset = html.match(/(?:src|href)="(\/_next\/static\/[^"]+?\.(?:js|css))"/)?.[1];
  assert.ok(asset);
  await check(asset);
  console.log('PASS: crawler routes, social PNG dimensions, profile assets and Next.js resource');
  const missing = await check('/seo-smoke-missing-page', 404);
  const missingHtml = await missing.text();
  assert.match(missingHtml, /noindex/);
  assert.doesNotMatch(missingHtml, /application\/ld\+json/);
  console.log('PASS: unknown route returns 404/noindex without profile schema');
} finally {
  if (server.exitCode === null) { server.kill('SIGTERM'); await once(server, 'exit'); }
}
