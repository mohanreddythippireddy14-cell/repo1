import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';

const pages = JSON.parse(readFileSync('pages.json','utf8'));
const email = '';
const subject = 'Discuss an institutional pilot';
const draft = 'Hello CogAIt team,\n\nI would like to discuss a classroom pilot at our institution.\n\nInstitution and department: \nSubject and class size: \nWhat we would like to learn from the trial: \n\nCould we arrange a conversation to agree on scope and goals?\n\nThank you,';
const mailLink = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(draft);
const contactLink = email ? mailLink : '/pilots/#enquiry';
const paths = {
  mail:'<rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3 6 9 7 9-7"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  left:'<path d="m15 5-7 7 7 7"/>',
  right:'<path d="m9 5 7 7-7 7"/>',
  play:'<path fill="currentColor" stroke="none" d="M7 4.5Q7 3.5 8 4L20 11.2Q21 12 20 12.8L8 20Q7 20.5 7 19.5Z"/>',
  close:'<path d="M5 5 19 19M5 19 19 5"/>',
  menu:'<path d="M2 6h20M2 12h20M2 18h20"/>',

  student:'<path d="m1.5 8 10.5-5 10.5 5-10.5 5zM5 10v6q7 5 14 0v-6M22 8v8m0 0-1 2h2l-1-2"/>',
  lecturer:'<path d="M9.5 4H22v13h-9M14 8h5m-5 3h3M3 21v-6a2 2 0 0 1 2-2h4l4-3 1.5 2L10 16v5M6 17v4"/><circle cx="6.5" cy="8" r="2.9"/>',
  college:'<path d="M2 9h20v-2L12 2 2 7zM5 11v7m5-7v7m4-7v7m5-7v7M3 19h18M1 22h22"/><circle cx="12" cy="6" r=".6"/>',
  book:'<path d="M12 6C9 4 5 3 1.5 4v15c3.5-1 7 0 10.5 2 3.5-2 7-3 10.5-2V4C19 3 15 4 12 6v15M5 8l4 1m-4 3 4 1m6-4 4-1m-4 5 4-1"/>',
};
const icon = name => `<svg class="icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7">${paths[name]}</svg>`;
const brand = '<a class="brand" href="/" aria-label="CogAIt home"><img src="/assets/logo.svg" width="44" height="44" alt="">CogAIt</a>';
const link = (slug,label,here) => `<a href="${slug ? '/'+slug+'/' : '/'}" ${here===slug?'aria-current="page"':''}>${label}</a>`;
const pilot = `<a class="button" href="${contactLink}">${subject}</a>`;
const routes = {students:'Students',lecturers:'Lecturers',institutions:'Institutions'};
function header(current){
  return `<a class="skip" href="#main">Skip to content</a>
  <header class="${current===''?'overlay':''}"><div class="wrap mast">
  ${brand}
  <nav id="nav" aria-label="Main">
    ${link('','Home',current)}${link('how-it-works','How it works',current)}
    <div class="dropdown">
      <button type="button" aria-controls="audience" aria-expanded="false" class="${current in routes?'active':''}">Who it’s for ${icon('down')}</button>
      <div id="audience" hidden>${Object.entries(routes).map(([slug,label])=>link(slug,label,current)).join('')}</div>
    </div>
    ${link('research','Research',current)}${link('about','About',current)}
  </nav>
  <a class="button top-cta" href="/contact/">${icon('mail')}Contact us</a>
  <button class="toggle" aria-label="Open menu" aria-controls="nav" aria-expanded="false">${icon('menu')}</button>
  </div></header>`;
}
const footer = `<footer><div class="wrap foot">
  <div>${brand}<p>Human–AI collaboration in education</p></div>
  <div><strong>CogAIt</strong><a href="/vision/">Vision</a><a href="/about/">About</a><a href="/media/">Media</a></div>
  <div><strong>Classroom</strong><a href="/how-it-works/">How it works</a><a href="/demo/">Demo overview</a><a href="/research/">Research</a></div>
  <div><strong>Who it’s for</strong><a href="/students/">Students</a><a href="/lecturers/">Lecturers</a><a href="/institutions/">Institutions</a></div>
  <div><strong>Get in touch</strong><a href="/pilots/">Institutional pilots</a><a href="/contact/">Contact &amp; FAQ</a></div>
  </div></footer>`;
const callout = `<section class="callout"><div class="wrap"><div><h2>Bring one assignment from your class.</h2>
  <p>We’ll work with your teaching team to choose a batch, agree on a timetable and decide what to look for in students’ work.</p></div>${pilot}</div></section>`;
const storyLink = `<a class="story-link" href="/media/#story">${icon('play')}<span>Watch the walkthrough <small>1:20</small></span></a>`;
const home = `<section class="hero" aria-label="CogAIt perspectives" aria-roledescription="carousel">
  <img class="scene" src="/assets/discussion.webp" fetchpriority="high" alt="Students leaning over their notes and talking in a lecture hall.">
  <div class="shade"></div>
  <div class="stage">
    <div class="lead">
      <div aria-live="polite" aria-atomic="true" id="slide-text">
        <h1>When AI helps,<br>who does the thinking?</h1>
        <p>With CogAIt, students work through problems with AI hints. Lecturers see where they got stuck and what changed their minds.</p>
      </div>
      <div class="actions">${pilot}${storyLink}</div>
    </div>
    <div class="dir">
      <button aria-label="Previous slide" data-move="-1">${icon('left')}</button>
      <button aria-label="Next slide" data-move="1">${icon('right')}</button>
    </div>
    <div class="pages" aria-label="Choose a slide">${['Students','Lecturers','Classroom'].map((name,i)=>`<button aria-label="${name} perspective" data-slide="${i}" aria-pressed="${!i}"></button>`).join('')}</div>
    <div class="pathways" role="group" aria-label="Explore CogAIt">
      <a href="/students/">${icon('student')}For students</a>
      <a href="/lecturers/">${icon('lecturer')}For lecturers</a>
      <a href="/institutions/">${icon('college')}For institutions</a>
      <a href="/research/">${icon('book')}Our research</a>
    </div>
  </div>
</section>
<section id="classroom" class="wrap split space classroom">
    <img src="/assets/student.webp" alt="Two students taking notes during a lecture." loading="lazy">
    <div><span class="eyebrow">Inside a CogAIt classroom</span><h2>“The ball stops at the top.”</h2>
    <p>A student sketches the path of a ball thrown across a field. Do they mean it stops rising, or that it stops moving altogether?</p>
    <p>Follow one physics question from the student’s first sketch to the lecturer’s next lesson.</p>
    <a class="button" href="/how-it-works/#cycle">See how it works</a></div>
  </section>
  <section class="lab"><div class="wrap split space">
    <div><span class="eyebrow">Research</span><h2>What can a student do without the hint?</h2>
    <p>Compare two kinds of AI guidance. Then explore how a fresh question could help a lecturer check for independent reasoning.</p>
    <a class="button light" href="/research/">Explore the research</a></div>
    <canvas id="network" aria-hidden="true"></canvas>
  </div></section>
  <section class="wrap split space">
    <img src="/assets/class.webp" loading="lazy" alt="Students taking notes while their instructor walks between desks.">
    <div><span class="eyebrow">For institutions</span><h2>What should the next lesson cover?</h2>
    <p>Two students can give the same answer for different reasons. CogAIt aims to help teaching teams pick up those differences across assignments and decide what to revisit.</p>
    <a class="button" href="/pilots/">Explore institutional pilots</a></div>
  </section>${callout}`;
const enquiry = `<section class="enquiry" id="enquiry"><h2>${subject}</h2>
  <p>${email ? 'Send your enquiry to <a href="mailto:'+email+'">'+email+'</a>.' : 'Prepare an email for your teaching team. The pilot inbox is awaiting confirmation.'}</p>
  <label for="draft">Enquiry draft</label><textarea id="draft" rows="10">${draft}</textarea>
  <div class="actions"><a id="mail" class="button" href="${mailLink}">Open email draft</a>
  <button class="text-button" data-copy="draft">Copy draft</button>
  ${email?'<button class="text-button" data-copy="address">Copy address</button><span hidden id="address">'+email+'</span>':''}</div>
  <div role="status" id="copy-status"></div></section>`;
const chapters = JSON.parse(readFileSync('walkthrough.json','utf8'));
const time = s => Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const story = `<section class="wrap" id="story" aria-labelledby="walkthrough-title">
  <span class="eyebrow">Institutional walkthrough · 1:20</span>
  <h1 id="walkthrough-title">${pages.media.title}</h1>
  <p>${pages.media.intro}</p>
  <video controls playsinline preload="metadata" width="1280" height="720" poster="/assets/pilot-poster.webp" aria-label="How a CogAIt pilot works" aria-describedby="illustration">
    <source src="/assets/CogAIt-walkthrough.mp4" type="video/mp4">
    <track kind="captions" label="English" srclang="en" src="/assets/walkthrough.vtt">
    <a href="/assets/CogAIt-walkthrough.mp4">Download the walkthrough</a>
  </video>
  <div class="controls">
    <button type="button" id="narrate" hidden aria-pressed="false">Narration off</button>
    <a href="/assets/CogAIt-walkthrough.mp4" download>Download video (MP4)</a>
  </div>
  <p id="illustration">The screens and figures illustrate a sample pilot. The video includes music and on-screen explanations. Optional narration uses your browser’s voice.</p>
  <details><summary>Chapters and transcript</summary>
    <ol id="transcript">${chapters.map(([label,script],i)=>`<li><button type="button" data-seconds="${i*8}"><span>${time(i*8)}</span> ${label}</button><p>${script}</p></li>`).join('')}</ol>
  </details>
</section>`;
const stamp = s => '00:'+time(s).padStart(5,'0')+'.000';
writeFileSync('dist/assets/walkthrough.vtt','WEBVTT\n\n'+chapters.map(([,script],i)=>
  stamp(8*i)+' --> '+stamp(8*i+8)+'\n'+script+'\n').join('\n'));
const widgets={'how-it-works':'cycle',research:'research',contact:'faq'};
function inside(slug, page){
  if(slug==='media') return story + callout;
  const parts = page.sections.map(s=>`<article><h2>${s.title}</h2><p>${s.body}</p></article>`).join('');
  const extra = {research:'<div id="research-lab"></div>', 'how-it-works':'<div id="cycle"></div><a class="text-link" href="/demo/">See the demo overview</a>',contact:enquiry+'<div id="questions"></div>', pilots:enquiry, demo:'<section id="demo-mount" aria-label="Classroom walkthrough"><a class="button" href="/how-it-works/#cycle">Explore the illustrated example</a></section>'}[slug] || '';
  return `<section class="inner-head"><div class="wrap split">
    <div><span class="eyebrow">${page.label}</span><h1>${page.title}</h1><p>${page.intro}</p></div>
    <img src="/assets/${page.image}.webp" class="${page.image}" alt="">
  </div></section>
  <div class="wrap body-content">${extra}<div class="entries">${parts}</div>
  ${slug==='students'?'<a class="button" href="/demo/">Explore the demo overview</a>':''}
  ${slug==='about'?'<a class="button" href="/vision/">Read our vision</a>':''}
  ${slug==='vision'?'<a class="button" href="/how-it-works/">See how it works</a>':''}
  ${slug==='institutions'?'<a class="button" href="/pilots/">Plan a pilot</a>':''}</div>
  ${['pilots','contact'].includes(slug)?'':callout}`;
}
function render(slug,title,description,body){
  const feature = widgets[slug];
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | CogAIt</title><meta name="description" content="${description}">
<meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer">
<meta property="og:title" content="${title} | CogAIt"><meta property="og:description" content="${description}">
<link rel="icon" href="/assets/logo.svg"><link rel="stylesheet" href="/site.css">
<script src="/site.js" defer></script>
${feature?`<link rel="stylesheet" href="/${feature}.css"><script src="/${feature}.js" defer></script>`:''}
</head><body>${header(slug)}<main id="main">${body}</main>${footer}</body></html>`;
  const dir = slug==='404'?'dist':'dist/'+slug;
  mkdirSync(dir,{recursive:true});
  writeFileSync(dir+(slug==='404'?'/404.html':'/index.html'),html);
}
render('', 'Thinking with AI', 'Explore how CogAIt connects student reasoning, AI guidance and lecturer follow-up in the classroom.',home);
for(const [slug,page] of Object.entries(pages))render(slug,page.label,page.intro,inside(slug,page));
render('404','Page not found','Find your way back to CogAIt.', '<div class="wrap space"><h1>We couldn’t find that page.</h1><a class="button" href="/">Back to home</a></div>');

