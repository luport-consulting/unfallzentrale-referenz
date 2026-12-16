import { test } from 'node:test';
import assert from 'node:assert/strict';
import { commonChecks, read, walk, size } from './common.mjs';

commonChecks({
  redirect: "location.hostname==='luport.de'",
  parentTarget: 'https://consulting.luport.de',
});

test('Weiterleitung bei Direktaufruf nur auf luport.de, lokal nicht', () => {
  const h = read('index.html');
  assert.ok(h.includes("location.replace('https://consulting.luport.de/#unfallzentrale')"));
  assert.match(h, /if\(location\.hostname==='luport\.de'\)/);
});

test('Höhe und Sprache über postMessage, Herkunft geprüft, Ziel-Origin explizit', () => {
  const h = read('index.html');
  assert.match(h, /parent\.postMessage\(\{type:'luport:height',h:h,height:h\},/);
  assert.match(h, /e\.source!==parent/);
  assert.ok(!/postMessage\([^)]*'\*'\)/.test(h), 'kein pauschales * als Ziel');
});

test('gleicher Aufbau wie die anderen Detailseiten: Eyebrow, Hero, Schlagwörter, Abschnitte 01–04', () => {
  const h = read('index.html');
  assert.match(h, /class="eyebrow reveal" data-lang="de"/);
  assert.match(h, /<h1 class="hero reveal">/);
  assert.match(h, /class="meta-row reveal"><span class="tag">/);
  for (const n of ['01', '02', '03', '04']) assert.ok(h.includes(`<span class="sec-num">${n}</span>`), n);
});

test('Link zu Instagram: neuer Tab, noopener, im Kopf und in 04, DE und EN', () => {
  const h = read('index.html');
  const links = h.match(/<a class="cta" href="https:\/\/www\.instagram\.com\/unfallzentrale\/" target="_blank" rel="noopener">/g) || [];
  assert.equal(links.length, 2);
  assert.match(h, /Zu Instagram/);
  assert.match(h, /Open Instagram/);
});

test('keine Kontaktdaten der Kundin oder des Kunden auf der Referenzseite', () => {
  const h = read('index.html').replace(/<script[\s\S]*?<\/script>/g, '');
  assert.ok(!/@[a-z0-9.-]+\.[a-z]{2,}/i.test(h.replace(/<style[\s\S]*?<\/style>/g, '')), 'keine E-Mail');
  assert.ok(!/\+49|\b0\d{3,4}[ \/-]?\d{3,}|Schleich|Straße \d/.test(h), 'keine Telefonnummer, Anschrift oder Personennamen');
});

test('Bilder: nur die drei Stilreferenzen als WebP, klein, mit Breite, Höhe und alt', () => {
  const imgs = walk().filter((f) => /\.(png|jpe?g|webp|gif|mp4|svg)$/i.test(f)).map((f) => f.replace(/.*\/media\//, 'media/'));
  assert.deepEqual(imgs.sort(), ['media/motiv-1.webp', 'media/motiv-2.webp', 'media/motiv-3.webp']);
  for (const f of imgs) assert.ok(size(f) <= 120 * 1024, f);
  for (const m of read('index.html').matchAll(/<img\b[^>]*>/g)) assert.match(m[0], /width="\d+" height="\d+"[^>]*alt="[^"]+"/);
});

test('Herkunftsprüfung: new URL(e.origin) steht in try (Origin "null")', () => {
  assert.match(read('index.html'), /try\{[^}]*new URL\(e\.origin\)[^}]*\}catch\(e\)\{return false;\}/);
});
