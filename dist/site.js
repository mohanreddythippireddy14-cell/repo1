const get = selector => document.querySelector(selector);
const menu = get('#nav');
const mobile = get('.toggle');
const audience = get('#audience');
const audienceButton = get('.dropdown button');

function showAudiences(open) {
  audience.hidden = !open;
  audienceButton.setAttribute('aria-expanded', String(open));
}
function showMenu(open) {
  menu.classList.toggle('open', open);
  mobile.setAttribute('aria-expanded', String(open));
  mobile.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  mobile.querySelector('path').setAttribute('d',open ? 'M5 5 19 19M5 19 19 5' : 'M2 6h20M2 12h20M2 18h20');
  if (!open) showAudiences(false);
}
audienceButton.onclick = () => showAudiences(audience.hidden);
mobile.onclick = () => showMenu(!menu.classList.contains('open'));
function outside(event) {
  if (!event.target.closest('.dropdown')) showAudiences(false);
  if (!event.target.closest('header')) showMenu(false);
}
document.addEventListener('click',outside);
document.addEventListener('focusin',outside);
document.addEventListener('keydown',event => {
  if (event.key !== 'Escape') return;
  if (!audience.hidden) {
    showAudiences(false);
    audienceButton.focus();
  } else if (menu.classList.contains('open')) {
    showMenu(false);
    mobile.focus();
  }
});

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
function carousel(){
  const hero = get('.hero');
  const photo = get('.scene');
  const title = get('.hero h1');
  const summary = get('.hero p');
  const slides = [
    [title.innerHTML,summary.textContent,photo.src,photo.alt],
    ['What did the student<br>mean by “it stops”?', 'See how a lecturer can use a student’s first attempt to decide which question to ask next.', '/assets/lecturer.webp', 'A lecturer gestures to a group of students by a classroom window.'],
    ['What should the next<br>lesson cover?', 'Start with a single assignment and see where students asked for help across the class.', '/assets/student.webp', 'Students taking notes together in a lecture hall.']
  ];
  let active = 0;
  function select(i){
    active = (i+slides.length)%slides.length;
    const [heading,copy,src,alt] = slides[active];
    title.innerHTML = heading;
    summary.textContent = copy;
    hero.dataset.slide = String(active);
    photo.src = src;
    photo.alt = alt;
    if (!reducedMotion.matches) photo.animate([{opacity:.55},{opacity:1}],{duration:420});
    hero.querySelectorAll('[data-slide]').forEach((button,index)=>button.setAttribute('aria-pressed',index===active));
  }
  hero.querySelectorAll('[data-move]').forEach(button=>button.onclick=()=>select(active+Number(button.dataset.move)));
  hero.querySelectorAll('[data-slide]').forEach(button=>button.onclick=()=>select(Number(button.dataset.slide)));
  let start;
  hero.addEventListener('touchstart',event=>start=event.touches[0],{passive:true});
  hero.addEventListener('touchend',event=>{
    if (!start) return;
    const dx = start.clientX-event.changedTouches[0].clientX;
    const dy = start.clientY-event.changedTouches[0].clientY;
    if (Math.abs(dx)>65 && Math.abs(dx)>Math.abs(dy)*1.8) select(active+Math.sign(dx));
    start=null;
  });
}
if (get('.hero')) carousel();

function network(canvas){
  const context=canvas.getContext('2d');
  if (!context) return;
  const nodes=Array.from({length:148},(_,i)=>{
    const y=1-2*(i+.5)/148;
    const radius=Math.sqrt(1-y*y);
    return {x:radius*Math.cos(i*2.4), y, z:radius*Math.sin(i*2.4)};
  });
  const edges=[];
  nodes.forEach((a,i)=>nodes.forEach((b,j)=>{
    if (j>i && Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)<.35) edges.push([i,j]);
  }));
  let angle=0;
  let frame;
  let visible=false;
  let lastTime=0;
  function draw(time){
    if (!visible) return;
    if (!reducedMotion.matches) frame=requestAnimationFrame(draw);
    if (time && time-lastTime<35) return;
    lastTime=time||0;
    const w=canvas.width,h=canvas.height;
    const scale=Math.min(w,h)*.44;
    context.clearRect(0,0,w,h);
    const projected=nodes.map(({x,y,z})=>{
      const depth=z*Math.cos(angle)-x*Math.sin(angle);
      const size=scale/(1-depth*.14);
      return {x:w/2+(x*Math.cos(angle)+z*Math.sin(angle))*size,y:h/2+y*size,depth};
    });
    context.lineWidth=1.3;
    for (const [i,j] of edges){
      const a=projected[i],b=projected[j];
      context.strokeStyle='rgba(165,155,250,'+(.33+a.depth*.23)+')';
      context.beginPath();
      context.moveTo(a.x,a.y);
      context.lineTo(b.x,b.y);
      context.stroke();
    }
    projected.forEach(({x,y,depth},i)=>{
      context.beginPath();
      context.arc(x,y,(2+depth)*w/650,0,Math.PI*2);
      context.fillStyle=i%7===0?'#ffcca9':'#d7d0ff';
      context.fill();
    });
    if(!reducedMotion.matches) angle+=.004;
  }
  function resize(){
    cancelAnimationFrame(frame);
    const ratio=Math.min(devicePixelRatio,2);
    canvas.width=canvas.clientWidth*ratio;
    canvas.height=canvas.clientHeight*ratio;
    draw(0);
  }
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;resize()}).observe(canvas);
  new ResizeObserver(resize).observe(canvas);
  reducedMotion.addEventListener('change',resize);
}
if(get('#network')) network(get('#network'));

if(get('#draft')){
  const mail=get('#mail');
  const draft=get('#draft');
  const prefix=mail.href.split('&body=')[0];
  draft.oninput=()=>mail.href=prefix+'&body='+encodeURIComponent(draft.value);
  document.querySelectorAll('[data-copy]').forEach(button=>button.onclick=async()=>{
    const source=document.getElementById(button.dataset.copy);
    try{
      await navigator.clipboard.writeText(source.value || source.textContent);
      get('#copy-status').textContent=source===draft?'Draft copied.':'Email address copied.';
    }catch{
      if(source===draft) draft.select();
      get('#copy-status').textContent='Select the text and use your device’s Copy command.';
    }
  });
}
function walkthrough(video) {
  const synth = window.speechSynthesis;
  const voice = get('#narrate');
  const chapters = [...document.querySelectorAll('#transcript li')];
  const buttons = chapters.map(item => item.querySelector('button'));
  let enabled = false, current = -1, speaking = null, savedVolume = 1;
  const stop = () => {
    if (speaking) synth.cancel();
    speaking = null;
    current = -1;
  };
  function narrate() {
    if (!enabled || video.paused || video.seeking || video.muted || !video.volume) return;
    const index = buttons.findLastIndex(b => Number(b.dataset.seconds) <= video.currentTime);
    if (index < 0 || current === index) return;
    stop();
    current = index;
    const phrase = new SpeechSynthesisUtterance(chapters[index].querySelector('p').textContent);
    phrase.lang = 'en-IN';
    phrase.rate = Math.min(2, 1.12 * video.playbackRate);
    phrase.volume = Math.min(1, video.volume * 2);
    speaking = phrase;
    phrase.onend = () => { if (speaking === phrase) speaking = null; };
    synth.speak(phrase);
  }
  if (synth && window.SpeechSynthesisUtterance) {
    voice.hidden = false;
    voice.onclick = () => {
      enabled = !enabled;
      voice.setAttribute('aria-pressed', String(enabled));
      voice.textContent = enabled ? 'Narration on' : 'Narration off';
      if (enabled) {
        savedVolume = video.volume;
        video.muted = false;
        video.volume = Math.min(savedVolume || 1, .34);
        if (video.paused) video.play().catch(() => {});
        else narrate();
      } else {
        stop();
        if (video.volume === .34) video.volume = savedVolume;
      }
    };
    for (const name of ['playing','timeupdate']) video.addEventListener(name,narrate);
    for (const name of ['pause','ended','seeking']) video.addEventListener(name,stop);
    video.addEventListener('volumechange', () => {
      if (video.muted || !video.volume) stop();
      else narrate();
    });
    window.addEventListener('pagehide',stop);
  }
  for (const button of buttons) button.onclick = () => {
    video.currentTime = Number(button.dataset.seconds);
    video.scrollIntoView({block:'center'});
    video.play().catch(() => {});
  };
}
if (get('#story video')) walkthrough(get('#story video'));

// Only show review navigation when the owner opens a guided review link.
if (new URLSearchParams(location.search).get('review') === '1') {
  const order = [
    ['', 'Home'], ['vision', 'Vision'], ['how-it-works', 'How it works'],
    ['demo', 'Demo'], ['students', 'Students'], ['lecturers', 'Lecturers'],
    ['institutions', 'Institutions'], ['research', 'Research'], ['pilots', 'Pilots'],
    ['about', 'About'], ['media', 'Media'], ['contact', 'Contact']
  ];
  const current=order.findIndex(([path])=>path===location.pathname.split('/')[1]);
  if(current!==-1){
    const bar=document.createElement('aside');
    bar.className='review';
    bar.setAttribute('aria-label','Page review');
    const reviewLink=(index,label)=>{
      const path=order[index][0];
      const link=document.createElement('a');
      link.href=(path?'/'+path+'/':'/')+'?review=1';
      link.textContent=label;
      return link;
    };
    const position=document.createElement('span');
    position.textContent='Page '+(current+1)+' of '+order.length;
    bar.append(position);
    if(current>0) bar.append(reviewLink(current-1,'Back'));
    if(current<order.length-1) bar.append(reviewLink(current+1,'Next · '+order[current+1][1]));
    const exit=document.createElement('a');
    exit.href=location.pathname;
    exit.textContent='×';
    exit.ariaLabel='Exit page review';
    bar.append(exit);
    document.body.append(bar);
    document.body.classList.add('reviewing');
  }
}
const overlayHeader = get('header.overlay');
if (overlayHeader) {
  const syncHeader = () => overlayHeader.classList.toggle('scrolled',scrollY > 24);
  window.addEventListener('scroll',syncHeader,{passive:true});
  syncHeader();
}

function enablePointer() {
  const desktop = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference) and (forced-colors:none)');
  const halo = document.createElement('div');
  halo.className = 'halo';
  halo.setAttribute('aria-hidden','true');
  document.body.append(halo);
  const hide = () => {
    document.body.classList.remove('pointer-on');
    halo.classList.remove('pressed');
  };
  const update = event => {
    const target = event.target;
    if (!desktop.matches || event.pointerType !== 'mouse' ||
        target.closest('input,textarea,select,[contenteditable=true],video,iframe')) {
      hide();
      return;
    }
    halo.style.left = event.clientX + 'px';
    halo.style.top = event.clientY + 'px';
    halo.classList.toggle('interactive',!!target.closest('button,a,summary,[role=button],label[for]'));
    halo.classList.toggle('over-photo',!!target.closest('.hero, .lab, header.overlay:not(.scrolled), .review'));
    document.body.classList.add('pointer-on');
  };
  document.addEventListener('pointermove',update,{passive:true});
  document.addEventListener('pointerdown',event=>{
    if (event.pointerType==='mouse') halo.classList.add('pressed');
    else hide();
  });
  document.addEventListener('pointerup',()=>halo.classList.remove('pressed'));
  document.documentElement.addEventListener('pointerleave',hide);
  window.addEventListener('blur',hide);
  document.addEventListener('keydown',hide);
  desktop.addEventListener('change',hide);
}
enablePointer();
