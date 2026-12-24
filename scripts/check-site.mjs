import assert from 'node:assert/strict';
import {readFileSync, existsSync, readdirSync} from 'node:fs';
import {join} from 'node:path';

const identity = {
  en: ['Labowatory of Xperiments.', 'No Hoomans Involved.', 'Wut? AI? Nah,', 'Never'],
  ru: ['Labалатория Xпериментов', 'без человеков', 'Шта? ИИ? Не, не слышали.', 'Никогда'],
};

for (const locale of ['en', 'ru']) {
  const base = locale === 'en' ? 'build' : 'build/ru';
  const lang = locale;
  const home = readFileSync(join(base, 'index.html'), 'utf8');
  const guide = readFileSync(join(base, 'cost-of-running/index.html'), 'utf8');
  const route = locale === 'en' ? '/cost-of-running/' : '/ru/cost-of-running/';
  assert.match(home, /Cost of Running/);
  for (const [html, page] of [[home, 'home'], [guide, 'guide']]) {
    assert.ok(!/<b[^>]*class="[^"]*navbar__title\b/.test(html), `Duplicate ${locale} ${page} navbar title`);
    assert.ok(html.includes('img/brand/favicon.svg'), `Missing ${locale} ${page} favicon`);
    for (const variant of ['black', 'white']) {
      assert.ok(html.includes(`img/brand/wordmark-${variant}.svg`), `Missing ${locale} ${page} ${variant} wordmark`);
    }
  }
  for (const variant of ['black', 'white']) {
    assert.ok(home.includes(`img/brand/mark-${variant}.svg`), `Missing ${locale} ${variant} mark`);
  }

  const [labTitle, labSubtitle, labJoke, codeword] = identity[locale];
  for (const label of [labTitle, labSubtitle, labJoke]) {
    assert.ok(home.includes(label), `Missing ${locale} identity: ${label}`);
  }
  const binary = Array.from(Buffer.from(codeword, 'utf8'), byte => byte.toString(2).padStart(8, '0')).join(' ');
  assert.ok(home.includes(binary), `Incorrect ${locale} identity binary`);
  assert.ok(home.includes(`href="${route}"`), `Missing localized guide link on ${locale} homepage`);
  assert.match(guide, /Cost of Running/);
  assert.ok(guide.includes(`lang="${lang}"`), `Incorrect document language: ${locale}`);
  assert.ok(guide.includes('https://apps.garmin.com/apps/a10244aa-1158-4adb-a83d-440b3189acec'));
  assert.ok((guide.match(/<h2\b/g) || []).length >= 10, `Missing guide sections: ${locale}`);
  assert.ok((guide.match(/<img\b/g) || []).length >= 10, `Missing guide illustrations: ${locale}`);
  assert.ok(guide.includes('/cost-of-running/') && guide.includes('/ru/cost-of-running/'), 'Missing locale navigation');
  for (const match of guide.matchAll(/<img[^>]+src="([^"]+)"/g)) {
    const src = match[1];
    if (src.startsWith('/') && !src.startsWith('//')) {
      assert.ok(existsSync(join('build', src)), `Missing built image ${src}`);
    }
  }
  assert.ok(readdirSync(base).some(name => /^search-index.*\.json$/.test(name)), `Missing ${locale} local search index`);
  console.log(`PASS: ${locale} homepage, guide, images, locale navigation and search index`);
}

for (const name of ['mark-black.svg', 'mark-white.svg', 'wordmark-black.svg', 'wordmark-white.svg', 'favicon.svg', 'favicon.ico']) {
  assert.ok(existsSync(join('build/img/brand', name)), `Missing brand asset: ${name}`);
}
console.log('PASS: brand assets, theme-aware navigation and favicons');
