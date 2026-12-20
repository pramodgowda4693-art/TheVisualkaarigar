const http=require('http'),fs=require('fs'),path=require('path'),os=require('os'),{spawn}=require('child_process');
const root=path.resolve(__dirname,'..'),out=path.join(root,'out'),artifacts=process.env.TVK_QA_OUTPUT || path.join(root,'artifacts');
const delay=ms=>new Promise(r=>setTimeout(r,ms));
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.txt':'text/plain','.xml':'application/xml'};
const server=require('./preview.cjs').createPreviewServer();
let chrome,ws,id=0;const pending=new Map(),events=[],checks=[],consoleErrors=[];
function send(method,params={}){return new Promise((resolve,reject)=>{const seq=++id;const timeout=setTimeout(()=>{pending.delete(seq);reject(new Error('CDP timed out: '+method));},20000);pending.set(seq,{resolve:r=>{clearTimeout(timeout);resolve(r);},reject:e=>{clearTimeout(timeout);reject(e);}});ws.send(JSON.stringify({id:seq,method,params}));});}
async function evaluate(expression){const result=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(result.exceptionDetails)throw new Error(JSON.stringify(result.exceptionDetails));return result.result.value;}
function check(name,pass,details){checks.push({name,pass:!!pass,details});if(!pass)console.log('FAIL',name,JSON.stringify(details));}
async function navigate(route){await send('Page.navigate',{url:'http://127.0.0.1:4174'+route});for(let i=0;i<80;i++){await delay(100);if(await evaluate('document.readyState === "complete" && !document.querySelector("#studio-intro")?.open'))break;}await delay(1200);}
async function viewport(width,height){await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<600});await delay(150);}
async function screenshot(name){console.log('Screenshot',name);await delay(600);const {data}=await send('Page.captureScreenshot',{format:'png',fromSurface:true,captureBeyondViewport:false});fs.writeFileSync(path.join(artifacts,name+'.png'),Buffer.from(data,'base64'));}
async function click(selector){return evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);}
async function main(){
 fs.mkdirSync(artifacts,{recursive:true});
 await new Promise(r=>server.listen(4174,'127.0.0.1',r));console.log('QA server ready');
 const profile=fs.mkdtempSync(path.join(os.tmpdir(),'tvk-exhibition-'));
 chrome=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--disable-gpu','--remote-debugging-port=0','--no-first-run','--no-default-browser-check','--disable-extensions','--disable-background-networking','--user-data-dir='+profile,'about:blank'],{windowsHide:true,stdio:['ignore','ignore','pipe']});
 let log='';chrome.stderr.on('data',d=>log+=d.toString());
 const portFile=path.join(profile,'DevToolsActivePort');for(let i=0;i<100&&!fs.existsSync(portFile);i++)await delay(100);if(!fs.existsSync(portFile))throw new Error('Chrome did not start '+log.slice(-1000));
 const port=fs.readFileSync(portFile,'utf8').split('\n')[0];console.log('Chrome debugging port',port);const targets=await (await fetch('http://127.0.0.1:'+port+'/json',{signal:AbortSignal.timeout(10000)})).json();
 ws=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){const p=pending.get(m.id);if(p){pending.delete(m.id);m.error?p.reject(new Error(JSON.stringify(m.error))):p.resolve(m.result);}}else{events.push(m);if(m.method==='Runtime.exceptionThrown')consoleErrors.push(m.params.exceptionDetails);if(m.method==='Log.entryAdded'&&m.params.entry.level==='error')consoleErrors.push(m.params.entry);}};
 const captureWidth=process.argv.includes('--mobile')?390:process.argv.includes('--tablet')?768:1440;
 const captureHeight=process.argv.includes('--mobile')?844:process.argv.includes('--tablet')?1024:900;
 const captureRoute=process.argv.find(a=>a.startsWith('--route='))?.slice(8)||'/';
 console.log('Chrome connected');await send('Page.enable');await send('Runtime.enable');await send('Log.enable');await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:process.argv.includes('--reduced')?'reduce':'no-preference'}]});await viewport(captureWidth,captureHeight);
 if(process.argv.includes('--capture')||process.argv.includes('--optimize'))await navigate(captureRoute);
 if(process.argv.includes('--capture')){
  await evaluate(`Promise.all(Array.from(document.querySelectorAll('.hero-photographs img')).map(i=>i.decode())).then(()=>document.fonts.ready)`);await delay(1000);
  console.log('Capture layout',JSON.stringify(await evaluate(`({width:innerWidth,gutter:getComputedStyle(document.documentElement).getPropertyValue('--studio-gutter'),headline:getComputedStyle(document.querySelector('h1')).fontSize,mobile:matchMedia('(max-width:599px)').matches})`)));
  const {data}=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false,fromSurface:true});const name=(captureRoute==='/'?'home':captureRoute.slice(1).replaceAll('/','-'))+(process.argv.includes('--reduced')?'-reduced-motion':'-'+captureWidth)+'.png';fs.writeFileSync(path.join(artifacts,name),Buffer.from(data,'base64'));return;
 }
 if(process.argv.includes('--optimize')){
  const mediaDir=path.join(root,'public','media');let count=0,original=0,optimized=0;
  for(const folder of ['projects','thumbs']){for(const file of fs.readdirSync(path.join(mediaDir,folder),{recursive:true}).filter(f=>f.endsWith('.jpg'))){const src='/media/'+folder+'/'+file.replaceAll('\\','/');const data=await evaluate(`(async()=>{const img=new Image();img.src=${JSON.stringify(src)};await img.decode();const canvas=document.createElement('canvas');canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;canvas.getContext('2d').drawImage(img,0,0);return canvas.toDataURL('image/webp',.84).split(',')[1];})()`);const source=path.join(mediaDir,folder,file),destination=source.replace(/\.jpg$/,'.webp');fs.writeFileSync(destination,Buffer.from(data,'base64'));original+=fs.statSync(source).size;optimized+=fs.statSync(destination).size;count++;}}
  fs.writeFileSync(path.join(artifacts,'image-optimization.json'),JSON.stringify({count,originalBytes:original,webpBytes:optimized,savedPercent:Math.round((1-optimized/original)*100)},null,2));console.log('Optimized',count,'images',original,'to',optimized,'bytes');return;
 }
 await send('Page.addScriptToEvaluateOnNewDocument',{source:`
   window.qaObservedTitlePlane = false;
   window.qaObservedIntro = false;
   new MutationObserver(records => {
     if (records.some(record => record.oldValue === "playing" || record.target.getAttribute("data-studio-intro") === "playing")) {
       window.qaObservedIntro = true;
     }
   }).observe(document, { subtree: true, attributes: true, attributeOldValue: true, attributeFilter: ["data-studio-intro"] });
   const observer = new MutationObserver(records => {
     if (records.some(record => record.target.hasAttribute?.("data-hero-plane") && record.target.style.visibility === "visible")) {
       window.qaObservedTitlePlane = true;
       observer.disconnect();
     }
   });
   observer.observe(document, { subtree: true, attributes: true, attributeFilter: ["style"] });
 `});
 await send('Page.navigate',{url:'http://127.0.0.1:4174/'});
 let introOpen=false;
 for(let i=0;i<40&&!introOpen;i++){
  await delay(100);
  introOpen=await evaluate('document.querySelector("#studio-intro")?.open === true').catch(()=>false);
 }
 check('Intro opens on first visit',introOpen);
 const duringIntro=async expression=>{
  for(let i=0;i<48;i++){
   if(await evaluate(expression))return true;
   await delay(100);
  }
  return false;
 };
 if(introOpen){
  await duringIntro('getComputedStyle(document.querySelector("#studio-intro")).position === "fixed"');
  const {x,y}=await evaluate(`(() => {
    const rect=document.querySelector(".studio-intro__skip").getBoundingClientRect();
    return {x:rect.left+rect.width/2,y:rect.top+rect.height/2};
  })()`);
  await send('Input.dispatchMouseEvent',{type:'mousePressed',x,y,button:'left',clickCount:1});
  await send('Input.dispatchMouseEvent',{type:'mouseReleased',x,y,button:'left',clickCount:1});
 }
 check('Skip restores homepage',await duringIntro('!document.querySelector("#studio-intro").open && !document.documentElement.hasAttribute("data-studio-intro")'));
 const visibleHeadline=`(() => {
  const headline = document.querySelector('#home-title');
  const letters = [...headline.querySelectorAll('[data-hero-letter]')];
  const accent = headline.querySelector('[data-hero-accent]');
  return headline.getAttribute('aria-label') === 'Visual Stories, Crafted with Intent.' &&
    accent.textContent === 'Crafted with Intent.' &&
    accent.childElementCount === 0 &&
    getComputedStyle(accent).clipPath === 'none' &&
    document.querySelector('[data-hero-icons]').style.visibility === 'hidden' &&
    letters.length > 0 && letters.every(letter => {
      const style = getComputedStyle(letter);
      return style.opacity === '1' && style.visibility === 'visible' && style.clipPath === 'none';
    });
 })()`;
 check('Pixel plane starts the title transition',await duringIntro('window.qaObservedTitlePlane'));
 check('Pixel icons give way to the headline',await duringIntro(`(() => {
  const letters = document.querySelectorAll('[data-hero-letter]');
  const accent = document.querySelector('[data-hero-accent]');
  return document.querySelector('[data-hero-icons]').style.visibility === 'visible' &&
    getComputedStyle(letters[0]).opacity === '1' && letters[0].style.clipPath.includes(' 0% ') &&
    accent.style.clipPath.includes('100%');
 })()`));
 check('Italic headline uses one continuous wipe',await duringIntro(`(() => {
  const accent = document.querySelector('[data-hero-accent]');
  return accent.childElementCount === 0 &&
    accent.style.clipPath.startsWith('inset(') && !accent.style.clipPath.includes('100%') &&
    CSS.supports('clip-path', accent.style.clipPath);
 })()`));
 check('Title transition settles on the visible headline',await duringIntro(visibleHeadline));
 await navigate('/');
 check('Default light theme',await evaluate('!document.documentElement.classList.contains("dark")'));
 check('Intro replays on a subsequent homepage load',await evaluate('window.qaObservedIntro && !document.querySelector("#studio-intro").open'));
 for(const [w,h] of [[320,568],[360,640],[390,844],[430,932],[768,1024],[820,900],[1024,768],[1280,800],[1440,900],[1920,1080],[844,390]]){
  await viewport(w,h);await navigate('/');
  const layout=await evaluate(`({width:innerWidth,scroll:document.documentElement.scrollWidth,broken:Array.from(document.images).filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src),h1:document.querySelector('h1').getBoundingClientRect().right,primary:document.querySelector('[data-story-opening] a[href="/work"]').getBoundingClientRect().bottom,secondary:document.querySelector('[data-story-opening] a[href="/book"]').getBoundingClientRect().bottom})`);
  check('Home '+w+'×'+h,layout.width===w&&layout.scroll<=w&&layout.broken.length===0&&layout.h1<=w&&layout.primary<=h&&layout.secondary<=h,layout);
  if(w===820)check('Desktop controls fit at the header breakpoint',await evaluate(`(() => {
    const content=document.getElementById("studio-header-content");
    return content.lastElementChild.getBoundingClientRect().right<=content.parentElement.getBoundingClientRect().right;
  })()`));
  if([390,1440,768].includes(w))await screenshot('home-'+w);
 }
 await viewport(1440,900);await navigate('/');
 const metrics=await evaluate(`({navigation:performance.getEntriesByType('navigation').map(x=>({domContentLoaded:x.domContentLoadedEventEnd,load:x.loadEventEnd})),resources:performance.getEntriesByType('resource').length})`);fs.writeFileSync(path.join(artifacts,'local-timing.json'),JSON.stringify(metrics,null,2));
 const story=await evaluate(`({height:document.querySelector('[data-story-sequence]').offsetHeight, animated:document.querySelector('[data-site-hero]').dataset.storyAnimated === 'true'})`);
 check('Cinematic hero animates',story.animated);
 for(const progress of [0,.25,.45,.68,.9,1,.45,0]){
  await evaluate(`window.scrollTo({top:(${story.height}-innerHeight)*${progress},behavior:'instant'})`);
  await delay(450);
  const bounds=await evaluate(`Array.from(document.querySelectorAll('[data-story-card]')).map(e=>e.style.transform)`);
  check('Motion '+progress,bounds.length===12&&bounds.every(transform=>transform.includes('translate')&&!transform.includes('NaN')));
  if(progress===.45)await screenshot('motion-stack');
 }
 await click('[data-story-opening] a[href="#home-services"]');
 check('Skip goes straight to services',await duringIntro('location.hash==="#home-services" && document.querySelectorAll(".work-category-card").length===4 && document.querySelector("#home-services").getBoundingClientRect().top<200'));
 await screenshot('home-categories-1440');
 check('Lens panel removed and manifesto retained',await evaluate('!document.querySelector("[data-story-lens]") && !!document.querySelector("[data-story-manifesto]")'));
 check('Client brands follow the protected hero',await evaluate(`(() => {
  const hero = document.querySelector("[data-story-sequence]").parentElement;
  return hero.nextElementSibling.classList.contains("client-brands") &&
    hero.nextElementSibling.nextElementSibling.getAttribute("aria-labelledby") === "studio-intro-title";
 })()`));
 check('The manifesto replaces the former philosophy heading',await evaluate(`(() => {
  const manifesto = document.querySelector("[data-story-manifesto]");
  return document.querySelector("#home-services").nextElementSibling === manifesto &&
    !document.getElementById("art-of-seeing") &&
    manifesto.nextElementSibling.getAttribute("aria-label") === "Photo stream";
 })()`));
 check('The photo stream leads into featured artists',await evaluate(`(() => {
  const stream = document.querySelector("[aria-label='Photo stream']");
  return stream?.closest("section").nextElementSibling.classList.contains("studio-experience");
 })()`));
 check('All four work cards have covers',await evaluate('document.querySelectorAll(".work-category-photo img").length === 4'));
 const artistRail = '[role="region"][aria-label="artist photographs"]';
 await evaluate('document.querySelector(' + JSON.stringify(artistRail) + ').scrollIntoView({block:"center",behavior:"instant"})');
 await click('[aria-label="Next artist photographs"]');
 await delay(750);
 check('Artist rail scrolls forward',await evaluate('document.querySelector(' + JSON.stringify(artistRail) + ').scrollLeft > 0'));
 await click('[aria-label="Previous artist photographs"]');
 await delay(750);
 check('Artist rail scrolls back',await evaluate('document.querySelector(' + JSON.stringify(artistRail) + ').scrollLeft < 2'));
 await evaluate('document.querySelector(".client-brands").scrollIntoView({block:"center",behavior:"instant"})');
 await delay(300);
 const logoPosition=()=>evaluate('new DOMMatrixReadOnly(getComputedStyle(document.querySelector(".client-brand-track")).transform).m41');
 const logoStart=await logoPosition();
 await delay(250);
 check('Client logos move left to right',await logoPosition()>logoStart);
 await click('[aria-label="Pause logo animation"]');
 check('Client logos can be paused',await evaluate('getComputedStyle(document.querySelector(".client-brand-track")).animationPlayState === "paused"'));
 await click('[aria-label="Play logo animation"]');

 await evaluate('window.scrollTo({top:document.body.scrollHeight,behavior:"instant"})');await delay(500);check('Header collapses on downward scroll',await evaluate('document.querySelector("header.studio-header").dataset.collapsed === "true"'));
 check('Footer film loads when reached',await evaluate('document.querySelector(".footer-bg").src.endsWith(".mp4") && document.querySelector(".footer-bg").loop'));
 await screenshot('footer-1440');
 const filmStatus=()=>evaluate(`(() => {
   const film = document.querySelector('.footer-bg');
   return { time: film.currentTime, muted: film.muted, paused: film.paused, ready: film.readyState, error: film.error?.message };
 })()`);
 let film=await filmStatus();
 for(let i=0;i<24&&!film.time&&!film.error;i++){
  await delay(250);
  film=await filmStatus();
 }
 check('Footer film plays',film.time>0,film);
 await evaluate('window.scrollBy({top:-200,behavior:"instant"})');await delay(500);check('Header expands on upward scroll',await evaluate('document.querySelector("header.studio-header").dataset.collapsed === "false"'));
 await navigate('/gallery');await screenshot('gallery-1440',true);check('Progressive gallery',await evaluate('document.querySelectorAll(".case-photo").length === 18'));
 await click('.case-photo');await delay(250);check('Gallery opens',await evaluate('document.querySelector(".case-lightbox").open'));check('Lightbox locks background scrolling',await evaluate('getComputedStyle(document.body).overflow === "hidden"'));
 await send('Input.dispatchKeyEvent',{type:'keyDown',key:'ArrowRight',code:'ArrowRight',windowsVirtualKeyCode:39});check('Gallery keyboard next',await evaluate('document.querySelector(".case-lightbox__controls p span").textContent.startsWith("2 /")'));
 await evaluate(`(()=>{const box=document.querySelector('.case-lightbox__image');box.dispatchEvent(new TouchEvent('touchstart',{touches:[new Touch({identifier:1,target:box,clientX:260,clientY:240})],bubbles:true}));box.dispatchEvent(new TouchEvent('touchend',{changedTouches:[new Touch({identifier:1,target:box,clientX:130,clientY:240})],bubbles:true}));})()`);check('Touch swipe advances photo',await evaluate('document.querySelector(".case-lightbox__controls p span").textContent.startsWith("3 /")'));
 for(let i=0;i<5;i++)await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Tab',code:'Tab',windowsVirtualKeyCode:9});check('Lightbox focus stays in dialog',await evaluate('document.querySelector(".case-lightbox").contains(document.activeElement)'));
 await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});await delay(100);check('Escape and focus restoration',await evaluate('!document.querySelector(".case-lightbox").open && document.activeElement.classList.contains("case-photo")'));
 await click('.gallery-more button');check('Gallery load more',await evaluate('document.querySelectorAll(".case-photo").length === 36'));
 await navigate('/gallery/portraits');check('Direct category route',await evaluate('document.querySelectorAll(".case-photo").length === 6'));
 await navigate('/gallery/birthdays');check('Honest empty collection',await evaluate('!!document.querySelector(".empty-gallery")'));
 await navigate('/work');await click('.studio-filter button:nth-child(3)');await delay(300);check('Shareable project filters',await evaluate('location.search.includes("portraits") && document.querySelectorAll(".project-card").length === 1'));await send('Page.reload');await delay(700);check('Filter survives reload',await evaluate('document.querySelectorAll(".project-card").length === 1'));
 for(const route of ['/work','/work/stories','/work/food-beverage','/work/commercial','/work/live','/work/sports','/work/the-raghu-dixit-project','/work/rajesh-krishnan','/services','/services/weddings','/services/food-beverage','/about','/pricing','/contact','/book?service=weddings','/work/outdoor-couple-portraits','/privacy','/terms']){
  for(const w of [390,1440]){await viewport(w,w===390?844:900);await navigate(route);const r=await evaluate(`({overflow:document.documentElement.scrollWidth>innerWidth,broken:Array.from(document.images).filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src),h1:document.querySelectorAll('h1').length})`);check(route+' '+w,!r.overflow&&r.broken.length===0&&r.h1===1,r);}if(['/work','/contact','/services'].includes(route))await screenshot(route.slice(1)+'-1440',true);
 }
 for(const [slug,service] of [['stories','stories'],['food-beverage','food-beverage'],['commercial','commercial'],['live','live-concerts'],['sports','sports']]){
  await navigate('/work/'+slug);await click('.editorial-masthead a[href^="/book"]');await delay(700);
  check('Category enquiry '+slug,await evaluate(`document.querySelector('#enquiry-service')?.value===${JSON.stringify(service)}`));
 }
 await navigate('/work/outdoor-couple-portraits');await click('.editorial-masthead a[href^="/book"]');await delay(700);
 check('Project and service are preselected',await evaluate('document.querySelector("#enquiry-service")?.value === "weddings" && document.querySelector(".enquiry-form strong")?.textContent === "Outdoor Couple Portraits"'));await click('button[type=submit]');await delay(100);check('Invalid form focuses first error',await evaluate('document.activeElement.id === "enquiry-name" && !!document.querySelector(".form-error")'));
 await evaluate(`(()=>{const set=(id,value)=>{const el=document.getElementById(id);Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,value);el.dispatchEvent(new Event('input',{bubbles:true}));};set('enquiry-name','Preview Test');set('enquiry-phone','9000000000');const ta=document.getElementById('enquiry-message');Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(ta,'A portrait session in natural light.');ta.dispatchEvent(new Event('input',{bubbles:true}));document.getElementById('enquiry-consent').click();})()`);
 await evaluate(`(() => { const input = document.querySelector('#enquiry-coverage'); input.value = 'Photography'; input.dispatchEvent(new Event('change', { bubbles: true })); })()`);
 await click('button[type=submit]');await delay(150);check('Honest prepared enquiry',await evaluate('document.querySelector("#prepared-message")?.value.includes("Project reference: Outdoor Couple Portraits") && document.querySelector("#prepared-message")?.value.includes("Coverage: Photography") && document.body.textContent.includes("Nothing has been sent or booked yet")'));check('Instagram destination',await evaluate('Array.from(document.links).some(a=>a.textContent.includes("Open Instagram") && a.href==="https://www.instagram.com/thevisualkaarigar.in/")'));
 await click('.enquiry-form .studio-button');await delay(150);check('Copy enquiry or manual copy fallback',await evaluate('document.body.textContent.includes("Message copied") || document.body.textContent.includes("Select and copy the message above")'));
 check('Contact actions use Kartik’s number',await evaluate('Array.from(document.querySelectorAll(\'a[href^="tel:"]\')).every(a=>a.getAttribute("href")==="tel:+916363852527")'));
 await viewport(390,844);await navigate('/');await click('[aria-label="Open menu"]');check('Mobile menu opens',await evaluate('document.querySelector(".studio-menu").open'));await click('.studio-menu a[href="/gallery"]');await delay(700);check('Mobile navigation',await evaluate('location.pathname==="/gallery" && !document.querySelector(".studio-menu").open'));
 await click('header button[aria-label="Switch to dark mode"]');await delay(100);await send('Page.reload');await delay(700);check('Theme persists',await evaluate('document.documentElement.classList.contains("dark")'));await screenshot('gallery-dark-390');
 await navigate('/');
 check('Mobile dark mode shows the full headline after the graphics',await duringIntro(`document.documentElement.classList.contains('dark') && ${visibleHeadline}`));
 await screenshot('home-dark-title-390');
 await click('header button[aria-label="Switch to light mode"]');
 const {identifier: blockIntro}=await send('Page.addScriptToEvaluateOnNewDocument',{source:`
   const play = HTMLMediaElement.prototype.play;
   HTMLMediaElement.prototype.play = function () {
     if (this.src.endsWith('/media/studio-intro-web.mp4')) {
       window.introAutoplayBlocked = true;
       return Promise.reject(new DOMException('Autoplay blocked for test', 'NotAllowedError'));
     }
     return play.apply(this, arguments);
   };
 `});
 await viewport(1440,900);
 await navigate('/');
 await delay(550);
 check('Intro recovers if autoplay is unavailable',await evaluate('window.introAutoplayBlocked && !document.querySelector("#studio-intro").open && !document.documentElement.hasAttribute("data-studio-intro")'));
 await send('Page.removeScriptToEvaluateOnNewDocument',{identifier:blockIntro});
 await viewport(390,844);await navigate('/');
 check('Mobile intro plays on load and releases the video',await evaluate('window.qaObservedIntro && !document.querySelector("#studio-intro").open && !document.querySelector("#studio-intro video").hasAttribute("src")'));
 await click('[data-play-studio-intro]');
 check('Mobile can play the authored intro',await evaluate('document.querySelector("#studio-intro").open && document.querySelector("#studio-intro video").src.endsWith("/media/studio-intro-web.mp4")'));
 await click('.studio-intro__skip');await delay(450);
 await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await viewport(1440,900);await navigate('/');check('Reduced motion has no intro, pinned stage or footer video source',await evaluate('!document.querySelector("#studio-intro").open && !document.querySelector("[data-site-hero]").hasAttribute("data-story-animated") && !document.querySelector(".footer-bg").hasAttribute("src")'));await screenshot('home-reduced-motion');await click('.studio-questions summary');check('FAQ opens with native control',await evaluate('document.querySelector(".studio-questions details").open'));
 check('No runtime errors',consoleErrors.length===0,consoleErrors);
 fs.writeFileSync(path.join(artifacts,'browser-qa.json'),JSON.stringify({checks,consoleErrors},null,2));console.log(JSON.stringify({passed:checks.filter(c=>c.pass).length,total:checks.length,failures:checks.filter(c=>!c.pass)},null,2));
 if(checks.some(check=>!check.pass))process.exitCode=1;
 if(checks.some(c=>!c.pass))process.exitCode=1;
}
main().catch(e=>{console.error(e);process.exitCode=1;}).finally(async()=>{if(ws){try{await send('Browser.close');}catch{}ws.close();}if(chrome)chrome.kill();server.close();});
