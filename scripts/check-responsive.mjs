import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { hero, phases, skills } from '../src/lib/portfolio.ts';
const root = path.resolve('dist');
const release = JSON.parse(await readFile('config/release.json','utf8'));
const production = release.publicationEnabled === true;
const publication = JSON.parse(await readFile('config/public-facing.json','utf8'));
const base = '/';
const sectionIds = ['process','leadership','machine','experience','skills','publications','contact'];
const allowedHosts = ['doi.org','patents.google.com'];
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
const scan = async page => (await new AxeBuilder({page}).withTags(axeTags).analyze()).violations.map(v=>({id:v.id,impact:v.impact,targets:v.nodes.map(n=>n.target)}));
const minTarget = async (locator, label) => {
  for (const item of await locator.all()) {
    const box = await item.boundingBox();
    assert.ok(box && box.width >= 44 && box.height >= 44, label + ' target smaller than 44px');
  }
};
await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
let browser;
try {
  browser = await chromium.launch({headless:true});
  await mkdir('test-results', {recursive:true});
  const origin = `http://127.0.0.1:${server.address().port}`;
  for (const width of [320,390,768,900,1024,1440]) {
    const context = await browser.newContext({viewport:{width,height:900}, reducedMotion:'reduce'});
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    page.on('response', response => { if (response.status() >= 400) errors.push(response.url() + ' ' + response.status()); });
    await page.goto(origin + base, {waitUntil:'networkidle'});
    await page.evaluate(() => document.fonts.ready);
    const metrics = await page.evaluate(async () => ({
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      fonts: await Promise.all(['600 32px "Instrument Sans Variable"','400 16px "Instrument Sans Variable"'].map(async font => (await document.fonts.load(font)).length > 0 && document.fonts.check(font))),
      h1: [...document.querySelectorAll('h1')].map(h => h.textContent.trim()),
      ids: [...document.querySelectorAll('main section[id]')].map(s => s.id),
    }));
    assert.equal(metrics.overflow,false,`horizontal overflow at ${width}`);
    assert.ok(metrics.fonts.every(Boolean), 'local fonts not loaded');
    assert.deepEqual(metrics.h1,[hero.headline]);
    assert.deepEqual(metrics.ids,sectionIds,'section order');
    if (production) assert.equal(await page.locator('meta[name="robots"]').count(),0,'must be indexable');
    else assert.equal(await page.locator('meta[name="robots"]').getAttribute('content'),'noindex, nofollow');

    // Links stay on the base path or go to approved public destinations only.
    const links = await page.locator('a[href]').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href')));
    const approved = [publication.contact.href, publication.email.href, publication.resume.assetPath].filter(Boolean);
    assert.ok(links.every(href => href.startsWith('#') || href.startsWith(base) || approved.includes(href) ||
      (href.startsWith('https://') && allowedHosts.includes(new URL(href).hostname))), 'unexpected link destination');

    // Keyboard: skip link first, then into main.
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement?.textContent?.trim()),'Skip to content');
    assert.deepEqual(await scan(page),[]);
    await page.keyboard.press('Enter');
    assert.equal(await page.evaluate(()=>document.activeElement?.id),'main-content');
    await page.evaluate(()=>{document.activeElement?.blur();window.scrollTo(0,0);});
    assert.deepEqual(await scan(page),[]);

    // Navigation: desktop bar or mobile menu, both jumping to page sections.
    const mobile = width < 1024;
    const header = page.locator('header');
    const menu = header.locator('details.mobile-nav');
    const nav = mobile ? header.locator('.mobile-links') : header.getByRole('navigation',{name:'Primary navigation'});
    if (mobile) {
      assert.equal(await menu.isVisible(),true);
      assert.equal(await menu.getAttribute('open'),null);
      await menu.locator('summary').focus();
      await page.keyboard.press('Enter');
      assert.notEqual(await menu.getAttribute('open'),null);
      // A tap outside the open menu closes it; so does Escape, which returns focus to the toggle.
      await page.mouse.click(4,4);
      assert.equal(await menu.getAttribute('open'),null,'mobile menu closes on a tap outside it');
      await menu.locator('summary').focus();
      await page.keyboard.press('Enter');
      await page.keyboard.press('Escape');
      assert.equal(await menu.getAttribute('open'),null,'mobile menu closes on Escape');
      assert.equal(await page.evaluate(()=>document.activeElement?.classList.contains('menu-toggle')),true);
      await page.keyboard.press('Enter');
      assert.notEqual(await menu.getAttribute('open'),null);
    } else {
      assert.equal(await nav.isVisible(),true);
      assert.equal(await menu.isVisible(),false);
    }
    assert.deepEqual(await nav.locator('a').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href'))),sectionIds.map(id=>base+'#'+id));
    await minTarget(nav.locator('a'),'navigation');
    await nav.getByRole('link',{name:'Experience'}).click();
    assert.ok(page.url().endsWith(base+'#experience'));
    if (mobile) assert.equal(await menu.getAttribute('open'),null,'mobile menu closes after choosing a section');
    await page.evaluate(()=>window.scrollTo(0,0));

    // Eight phases: one open at a time, operable from the keyboard; earlier phases read as done.
    const phaseItems = page.locator('[data-phase] details.phase');
    const openStates = () => phaseItems.evaluateAll(nodes=>nodes.map(n=>n.open));
    const only = index => phases.map((_, i) => i === index);
    assert.equal(await phaseItems.count(),phases.length);
    assert.deepEqual(await openStates(),only(0));
    assert.deepEqual(await page.locator('[data-phase] .phase-title').allTextContents(),phases.map(p=>p.title));
    await minTarget(page.locator('[data-phase] summary'),'phase summary');
    const fat = phases.findIndex(p => p.id === 'fat');
    await page.locator('[data-phase="fat"] summary').focus();
    await page.keyboard.press('Enter');
    assert.deepEqual(await openStates(),only(fat),'exclusive accordion');
    assert.equal(await page.locator('[data-phase="fat"] .phase-body').isVisible(),true);
    assert.ok((await page.locator('[data-phase="fat"] .phase-body').innerText()).includes('installation, operational and performance qualification tests'));
    await page.waitForTimeout(100); // let colour transitions settle
    const dotColors = await page.locator('[data-phase] .step-dot').evaluateAll(nodes=>nodes.map(n=>getComputedStyle(n).backgroundColor));
    assert.equal(dotColors[fat],'rgb(35, 66, 176)','open phase marked in cobalt');
    assert.ok(dotColors.slice(0,fat).every(c=>c==='rgb(232, 236, 251)'),'earlier phases marked done');
    assert.ok(dotColors.slice(fat+1).every(c=>c==='rgb(255, 255, 255)'),'later phases unmarked');
    assert.deepEqual(await scan(page),[]);
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('[data-phase="fat"] details').evaluate(n=>n.open),false);
    // Opening a phase below an open one brings the tapped heading to the top of the screen, just
    // below the sticky bar, with its details beneath it (76 px scroll padding + 12 px margin).
    const headingTop = 88;
    await page.locator('[data-phase="urs"] summary').click();
    await page.waitForTimeout(700);
    const piSummary=page.locator('[data-phase="pi"] summary');
    await piSummary.evaluate(e=>e.scrollIntoView({block:'end',behavior:'instant'}));
    await page.waitForTimeout(150);
    await piSummary.click();
    await page.waitForTimeout(900);
    const piTop=await piSummary.evaluate(e=>e.getBoundingClientRect().top);
    assert.ok(Math.abs(piTop-headingTop)<=2,`opened phase heading moves to the top at ${width}: ${Math.round(piTop)}`);
    const stickyBottom=await page.evaluate(()=>Math.max(0,...[...document.querySelectorAll('.site-header, .section-bar')].filter(e=>getComputedStyle(e).position==='sticky'&&e.getClientRects().length).map(e=>e.getBoundingClientRect().bottom)));
    assert.ok(piTop>=stickyBottom+8,`opened phase heading clears the sticky bar at ${width}: ${Math.round(piTop)} vs ${Math.round(stickyBottom)}`);
    await piSummary.click();
    await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
    assert.equal(await page.locator('[data-track-record] li').count(),6,'track record items');

    // Process flow: each box opens its phase; the equipment layout switches topics.
    assert.equal(await page.locator('[data-flow]').count(),phases.length,'one flow box per phase');
    await minTarget(page.locator('[data-flow]'),'process flow box');
    await page.locator('[data-flow="sat"]').click();
    await page.waitForTimeout(300);
    assert.equal(await page.locator('#phase-sat details').evaluate(n=>n.open),true,'flow box opens its phase');
    await page.waitForTimeout(600);
    const satTop=await page.locator('#phase-sat summary').evaluate(e=>e.getBoundingClientRect().top);
    assert.ok(Math.abs(satTop-headingTop)<=2,`flow box brings its phase heading to the top at ${width}: ${Math.round(satTop)}`);
    assert.deepEqual(await page.locator('[data-flow][aria-current="step"]').evaluateAll(n=>n.map(a=>a.dataset.flow)),['sat'],'the open phase is marked in the flow');
    assert.equal(await page.locator('.practice-wrap .practice-card').count(),2,'working standards and global operations side by side');
    assert.equal(await page.locator('.practice-wrap .check-list li').count(),5);
    assert.equal(await page.locator('.place-list li').count(),4);
    assert.equal(await page.locator('.place-list svg.flag').count(),4,'one flag per country');
    // Leadership (PP-028): two cards, six project-management items, a three-step decision ladder and a menu link.
    assert.equal(await page.locator('#leadership .practice-card').count(),2,'two leadership cards');
    assert.equal(await page.locator('[data-lead="projects"] .check-list li').count(),6,'six project-management items');
    assert.equal(await page.locator('[data-lead="team"] .lead-steps li').count(),3,'three leadership steps');
    assert.equal(await page.locator('#leadership h3').count(),2,'card headings sit below the section heading');
    assert.equal(await page.locator('a[href$="#leadership"]').count()>=1,true,'menu links to the leadership section');
    // From 1024 px, section introductions beside full-width content run to its edge (PP-015, PP-029).
    if (width >= 1024) for (const id of ['machine','leadership']) {
      const gap=await page.evaluate(sid=>{const s=document.getElementById(sid); const i=s.querySelector('.section-intro').getBoundingClientRect(); const c=s.querySelector('.page-container').getBoundingClientRect(); const cs=getComputedStyle(s.querySelector('.page-container')); return Math.round(c.right-parseFloat(cs.paddingRight)-i.right);},id);
      assert.ok(gap<=1,`${id} introduction runs to the content edge at ${width}: ${gap}px short`);
    }
    // Menu labels never break mid-word (seven sections; PP-028).
    const tallLinks=await page.evaluate(()=>[...document.querySelectorAll('.desktop-nav .nav-link')].filter(a=>a.offsetParent&&a.getBoundingClientRect().height>46).map(a=>a.textContent.trim()));
    assert.deepEqual(tallLinks,[],`desktop menu labels on one line at ${width}`);
    assert.equal(await page.locator('#experience .role.is-current').count(),1,'one current role on the timeline');
    assert.equal(await page.locator('[data-spot-panel="feeding"]').isVisible(),true,'first layout topic shown by default');
    await page.locator('[data-explorer] .spot-chip[data-spot="inspection"]').click();
    assert.equal(await page.locator('[data-spot-panel="inspection"]').isVisible(),true);
    assert.equal(await page.locator('[data-spot-panel="feeding"]').isVisible(),false);
    assert.equal(await page.locator('[data-explorer] svg.layout:visible g.st.is-active').count(),4,'every station that inspects, and the reject station, is highlighted');
    assert.equal(await page.locator('[data-explorer] svg.layout:visible g.st.is-active[data-topics~="assembly"]').count(),1,'one assembly station also inspects');
    assert.equal(await page.locator('[data-explorer] svg.layout:visible').count(),1,'one drawing per screen size');
    assert.deepEqual(await page.locator('[data-explorer] svg.layout:visible .sid').allTextContents(),['S01','S02','S03','S04','S05','S06','S07','S08','S09','S10'],'stations S01 to S10 are labelled');
    assert.equal(await page.locator('[data-explorer] svg.layout:visible g.ext[data-topics="feeding"]').count(),5,'five feeders: two tray loaders, three bowl feeders');
    assert.equal(await page.locator('[data-explorer] svg.layout:visible .cone').count(),3,'three camera stations (S04, S07, S08)');
    await minTarget(page.locator('[data-explorer] button:visible, [data-explorer] .spot-steps a:visible'),'interactive control');
    assert.equal(await page.locator('.section-bar').isVisible(),mobile,'section bar only below 1024px');
    if (mobile) assert.deepEqual(await page.locator('.section-bar a').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href'))),sectionIds.map(id=>base+'#'+id));
    assert.deepEqual(await scan(page),[]);
    await page.evaluate(()=>window.scrollTo(0,0));

    // Résumé content.
    assert.equal(await page.locator('[data-record-id]').count(),3);
    assert.equal(await page.locator('[data-credential-id]').count(),4);
    assert.equal(await page.locator('[data-publication-id]').count(),3);
    assert.equal(await page.locator('[data-patent-id]').count(),1);
    assert.deepEqual(await page.locator('[data-skill-group]').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('data-skill-group'))),skills.groups.map(g=>g.group));

    // Contact: exactly the approved destinations.
    const contact = page.locator('#contact');
    assert.equal(await contact.locator('[data-approved-contact-link]').getAttribute('href'),publication.contact.href);
    assert.equal(await contact.locator('[data-approved-email-link]').getAttribute('href'),publication.email.href);
    assert.equal(await contact.locator('[data-approved-email-link]').innerText(),publication.email.label);
    await minTarget(contact.locator('a'),'contact');
    assert.equal(await page.locator('section[aria-labelledby="hero-heading"] a').count(),0,'hero holds no contact buttons; contact is at the end');
    const portrait=page.locator('.hero-portrait');
    assert.equal(await portrait.getAttribute('alt'),`Portrait of ${hero.name}`);
    assert.ok(await portrait.evaluate(img=>img.complete&&img.naturalWidth>0),'portrait loads');
    const heroBox=await page.evaluate(()=>{const t=document.querySelector('.hero-title');const r=document.createRange();r.selectNodeContents(t);
      const lines=Math.round(t.getBoundingClientRect().height/parseFloat(getComputedStyle(t).lineHeight));
      const g=document.querySelector('.glance').getBoundingClientRect(),c=document.querySelector('.hero-intro').getBoundingClientRect();
      return {lines,fits:r.getBoundingClientRect().width<=t.clientWidth+1,beside:g.left>=c.right};});
    if(width>=768) assert.ok(heroBox.lines===1&&heroBox.fits,'title on one line at '+width);
    if(width>=1024) assert.ok(heroBox.beside,'glance box beside the copy at '+width);
    // Headings, subheadings and labels keep the main words capitalized (published titles of papers excluded).
    const notTitleCase=await page.evaluate(()=>{const minor=new Set(['a','an','and','as','at','by','for','from','in','of','on','or','per','the','to','vs','with']);
      return [...document.querySelectorAll('main h2, main h3:not(.record-title), .track-label, .body-label, .spot-label, .glance-machines dt, .spot-chip, .flow-title, .section-bar a, .site-header nav a')]
        .map(e=>e.textContent.replace(/\s+/g,' ').trim()).filter(t=>t.split(' ').some((w,i)=>/^[a-z]/.test(w)&&(i===0||!minor.has(w))));});
    assert.deepEqual(notTitleCase,[],'headings and labels in title case');
    // Type scale stays consistent: one size per role.
    const scale=await page.evaluate(()=>{const fs=sel=>[...new Set([...document.querySelectorAll(sel)].map(e=>getComputedStyle(e).fontSize))];
      return {h1:parseFloat(getComputedStyle(document.querySelector('h1')).fontSize),h2:fs('main h2:not(.practice-heading)'),panel:fs('.track-heading, .practice-heading'),
        label:fs('.track-label, .phase-body .body-label, .spot-label'),caption:fs('.flow-caption, .layout-caption'),meta:fs('.record-meta, .role-dates')};});
    for(const [role,sizes] of Object.entries(scale)) if(Array.isArray(sizes)) assert.equal(sizes.length,1,`one ${role} size at ${width}: ${sizes}`);
    if(width>=1024) assert.ok(scale.h1>parseFloat(scale.h2[0]),`page title larger than section headings at ${width}`);
    assert.equal(await page.locator('main form, a[href^="tel:"]').count(),0);
    if (production && publication.resume.status === 'approved') assert.equal(await page.locator('[data-approved-resume-link]').getAttribute('href'),publication.resume.assetPath);
    else assert.equal(await page.locator('a[download], a[href$=".pdf"]').count(),0);
    assert.equal(await page.locator('footer [data-prelaunch-footer-notice]').count(),production?0:1);
    assert.equal(await page.locator('a[href*="/design-system/"]').count(),0);

    await page.evaluate(()=>{document.activeElement?.blur();window.scrollTo(0,0);});
    await page.screenshot({path:`test-results/home-${width}.png`,fullPage:true});
    assert.deepEqual(errors,[]);
    console.log(`${width}px: layout, fonts, keyboard, navigation, phases, contact gates, targets and axe PASS`);
    await context.close();
  }
  if (!production) {
    const context = await browser.newContext({viewport:{width:1440,height:900}});
    const page = await context.newPage();
    const response = await page.goto(origin + base + 'design-system/', {waitUntil:'networkidle'});
    assert.equal(response.status(),200);
    assert.equal(await page.locator('meta[name="robots"]').getAttribute('content'),'noindex, nofollow');
    await page.screenshot({path:'test-results/design-specimen-1440.png',fullPage:true});
    await context.close();
    console.log('Internal design specimen: prelaunch only, noindex PASS');
  }
} finally { if(browser) await browser.close(); await new Promise(resolve=>server.close(resolve)); }
