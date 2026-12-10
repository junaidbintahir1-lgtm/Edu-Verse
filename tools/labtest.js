/* EduVerse Labs test helper (needs Node and Playwright: npm i -g playwright && npx playwright install chromium).
   Usage: node tools/labtest.js <route-after-#> <out.png> [js-file-to-eval-in-page] [width]
   Example: node tools/labtest.js lab-open-phys-pendulum-o pendulum.png
   Opens the local site signed in as a test student WITH a Lab Pass, goes to the route, runs the optional script
   (an async IIFE that may return a value), saves a full-page screenshot, and prints page errors and whether the page
   scrolls sideways. Start the server first, in the repository folder:  python3 -m http.server 8791  */
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [route,out,js,width]=process.argv.slice(2);
const b=await chromium.launch();const p=await b.newPage({viewport:{width:parseInt(width||'1280',10),height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PAGEERROR '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|supabase|ERR_/i.test(m.text()))errs.push('CONSOLE '+m.text())});
await p.addInitScript(()=>{try{localStorage.setItem('ev_lab_v1',JSON.stringify({pass:{until:Date.now()+864e5*30,email:''}}));}catch(e){}});
await p.goto('http://localhost:8791/index.html');await p.waitForFunction(()=>window.EV&&EV.ST&&window.EVLab);
await p.evaluate(()=>{EV.ST.profile={name:'Test',level:'o'}});
await p.evaluate(r=>{location.hash='#'+r;},route);await p.waitForTimeout(1500);
if(js&&fs.existsSync(js)){try{const r=await p.evaluate(fs.readFileSync(js,'utf8'));if(r!==undefined)console.log('RESULT',JSON.stringify(r));}catch(e){console.log('SCRIPT ERROR',e.message);}await p.waitForTimeout(700);}
await p.screenshot({path:out,fullPage:true});
console.log('overflowX',await p.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+1));
console.log('errors',JSON.stringify(errs));await b.close();})();
