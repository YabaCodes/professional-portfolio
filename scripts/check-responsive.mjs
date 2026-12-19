import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
const root = path.resolve('dist');
const publication = JSON.parse(await readFile('config/public-facing.json','utf8'));
const base = '/';
const sectionIds = ['profile','track-record','lifecycle','leadership','experience'];
const types = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.woff2':'font/woff2','.woff':'font/woff'};
const server = createServer(async (req,res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    if (!url.pathname.startsWith(base)) { res.writeHead(404).end(); return; }
    let file = path.resolve(root, decodeURIComponent(url.pathname.slice(base.length)));
    if (file !== root && !file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
    if ((await stat(file)).isDirectory()) file = path.join(file,'index.html');
    res.writeHead(200, {'Content-Type':types[path.extname(file)] ?? 'application/octet-stream'}).end(await readFile(file));
  } catch { res.writeHead(404).end(); }
});
const axeTags = ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa'];
const scan = async page => (await new AxeBuilder({page}).withTags(axeTags).analyze()).violations.map(v=>({id:v.id,impact:v.impact,targets:v.nodes.map(n=>[n.target,n.failureSummary])}));
await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
let browser;
try {
  browser = await chromium.launch({headless:true});
  await mkdir('test-results', {recursive:true});
  const origin = `http://127.0.0.1:${server.address().port}`;
  // Block the deferred site script to isolate the theme chosen by the HTML head.
  for (const [device, saved, expected] of [
    ['light','dark',true], ['dark','light',false], ['dark',null,true],
    ['light',null,false], ['dark','invalid',true], ['dark','blocked',true],
  ]) {
    const page = await browser.newPage({colorScheme:device});
    const session = await page.context().newCDPSession(page);
    await session.send('Emulation.setCPUThrottlingRate', {rate:4});
    await page.route('**/*.js', route => route.abort());
    await page.addInitScript(value => {
      if (value === 'blocked') {
        Object.defineProperty(window,'localStorage',{get() { throw new DOMException('Blocked','SecurityError'); }});
      } else if (value !== null) {
        localStorage.setItem('portfolio-theme',value);
      }
    }, saved);
    await page.goto(origin);
    await page.reload();
    assert.equal(await page.locator('html').evaluate(el => el.hasAttribute('data-dark')), expected,
      'Initial theme for '+device+' device and '+saved+' preference');
    await page.close();
  }
  for (const width of [320,390,768,900,1024,1440]) {
    const context = await browser.newContext({viewport:{width,height:900}, reducedMotion:'reduce'});
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    page.on('response', response => { if (response.status() >= 400) errors.push(response.url() + ' ' + response.status()); });
    await page.goto(origin + base, {waitUntil:'networkidle'});
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, 'overflow at '+width);
    assert.equal(await page.locator('h1').count(), 1);
    assert.equal(await page.evaluate(async () => (await document.fonts.load('500 16px "IBM Plex Sans"')).length > 0), true);
    const columns = await page.locator('.flow-strip').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length);
    assert.equal(columns, width < 640 ? 4 : 8);
    assert.match(await page.locator('footer').first().innerText(), /© \d{4} Yeabsra Mekdim/);
    await page.evaluate(() => document.addEventListener('scrollend', event => event.stopImmediatePropagation(), true));
    const nav = page.locator('.portfolio-nav');
    assert.deepEqual(await nav.locator('a').evaluateAll(nodes => nodes.map(a => a.hash.slice(1))), sectionIds);
    for (const id of ['experience','track-record','leadership','lifecycle']) {
      await nav.locator('a[href="#'+id+'"]').click();
      await page.waitForFunction(id => document.querySelector('.portfolio-nav [aria-current]')?.hash === '#'+id, id);
      assert.ok(Math.abs(await page.locator('#'+id).evaluate(el => el.getBoundingClientRect().top - document.querySelector('.site-bar').getBoundingClientRect().bottom)) < 5);
    }
    await nav.locator('a[href="#lifecycle"]').click();
    await page.evaluate(() => window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'}));
    await page.waitForFunction(() => document.querySelector('.p-progress-bar').style.transform === 'scaleX(1)' &&
      document.querySelector('.portfolio-nav [aria-current]')?.hash === '#experience');
    await page.evaluate(() => window.scrollTo({top:0,behavior:'instant'}));
    await page.waitForFunction(() => document.querySelector('.p-progress-bar').style.transform === 'scaleX(0)' &&
      document.querySelector('.portfolio-nav [aria-current]')?.hash === '#profile');
    await nav.locator('a[href="#experience"]').click();
    const wordmark = page.locator('.site-bar').getByRole('link', {name:'Yeabsra Mekdim', exact:true});
    await wordmark.focus();
    await wordmark.press('Enter');
    await page.waitForFunction(() => location.hash === '#profile' && document.querySelector('.portfolio-nav [aria-current]')?.hash === '#profile');
    await page.locator('[data-flow-btn="fat"]').click();
    const fat = page.locator('[data-phase-toggle="fat"]');
    assert.equal(await fat.getAttribute('aria-expanded'),'true');
    if (width === 390 || width === 1440) {
      await page.emulateMedia({reducedMotion:'no-preference'});
      await page.locator('[data-mode-choice="dark"]').click();
      await fat.click();
      await page.locator('[data-flow-btn="sat"]').click();
      await page.waitForFunction(() => {
        const card = document.querySelector('#phase-sat');
        const strip = document.querySelector('[data-flow-strip]');
        return card.contains(document.activeElement) &&
          Math.abs(card.getBoundingClientRect().top - strip.getBoundingClientRect().bottom - 12) < 2 &&
          !document.querySelector('[data-phase-list]').getAnimations({subtree:true})
            .some(animation => animation.transitionProperty === 'grid-template-rows');
      }, undefined, {timeout:4000});
      await page.emulateMedia({reducedMotion:'reduce'});
      await page.locator('[data-flow-btn="fat"]').click();
    }
    await fat.click();
    assert.equal(await fat.getAttribute('aria-expanded'),'false');
    await page.locator('[data-topic-btn="reject"]').click();
    for (const view of ["iso", "plan"]) {
      await page.locator(`[data-drawing="${view}"]`).click();
      const sheet = page.locator(`[data-sheet="${view}"]:visible`);
      assert.equal(await sheet.locator('[data-station="09"].is-active').count(), 1);
      assert.equal(await sheet.locator(view === "iso" ? '[data-part="Reject bin"].is-active' : ".ext.is-active[data-topics=reject]").count(), 1);
    }
    await page.locator('[data-topic-btn="inspection"]').click();
    assert.equal(await page.locator('[data-topic-panel]:visible').getAttribute('data-topic-panel'),'inspection');
    await page.locator('[data-topic-panel]:visible [data-jump-phase="fat"]').click();
    assert.equal(await fat.getAttribute('aria-expanded'),'true');
    if ([320,390,1440].includes(width)) {
      await page.emulateMedia({reducedMotion:'no-preference'});
      await page.locator('[data-topic-btn="feeding"]').click();
      for (const id of ['urs','fat','sat']) {
        const link = page.locator('[data-topic-panel]:visible [data-jump-phase="'+id+'"]');
        await link.click();
        await page.waitForFunction(id => {
          const heading = document.querySelector('#phase-'+id);
          const strip = document.querySelector('[data-flow-strip]');
          return heading.contains(document.activeElement) &&
            Math.abs(heading.getBoundingClientRect().top - strip.getBoundingClientRect().bottom - 12) < 2;
        }, id, {timeout:4000});
      }
      await page.emulateMedia({reducedMotion:'reduce'});
    }
    assert.equal(await page.locator('#experience .flag').count(),4);
    assert.equal(await page.locator('[data-record-id]').count(),3);
    assert.equal(await page.locator('[data-credential-id]').count(),4);
    assert.equal(await page.locator('[data-publication-id]').count(),3);
    assert.equal(await page.locator('[data-patent-id]').count(),1);
    assert.equal(await page.locator('#contact [data-approved-email-link]').getAttribute('href'),publication.email.href);
    assert.equal(await page.locator('#contact [data-approved-contact-link]').getAttribute('href'),publication.contact.href);
    for (const theme of ['dark','light']) {
      await page.locator('[data-mode-choice="'+theme+'"]').click();
      assert.equal(await page.locator('html').evaluate(el=>el.hasAttribute('data-dark')),theme==='dark');
      await page.reload({waitUntil:"networkidle"});
      await page.evaluate(() => window.scrollTo({top:0,behavior:"instant"}));
      assert.equal(await page.locator("html").evaluate(el => el.hasAttribute("data-dark")), theme === "dark");
      if(width===390 || width===1440) assert.deepEqual(await scan(page),[],theme+' accessibility at '+width);
    }
    assert.deepEqual(errors,[]);
    await context.close();
    console.log(width+'px navigation, phase, machine and theme checks passed');
  }
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
