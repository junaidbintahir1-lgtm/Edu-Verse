const { chromium } = require('playwright'); const { spawn } = require('child_process');
(async()=>{
 const b=await chromium.launch();
 for (const ep of process.argv.slice(2)) {
  const p=await b.newPage({viewport:{width:540,height:960}}); p.on('pageerror',e=>console.log('ERR',e.message));
  await p.goto('http://localhost:8767/cartoon/short.html?ep='+ep); await p.evaluate(()=>window.EVCartoon.ready);
  const dur=await p.evaluate(()=>window.EVCartoon.DUR), n=Math.floor(dur*30), dir='/home/user/Edu-Verse/cartoon/episodes/'+ep;
  const ff=spawn('ffmpeg',['-y','-f','image2pipe','-framerate','30','-i','-','-i',dir+'/voice.mp3','-c:v','libx264','-pix_fmt','yuv420p','-crf','19','-c:a','aac','-b:a','128k','-shortest',dir+'/video.mp4'],{stdio:['pipe','ignore','ignore']});
  for(let i=0;i<n;i++){ const d=await p.evaluate(t=>{window.EVCartoon.render(t);return document.getElementById('c').toDataURL('image/jpeg',.93).split(',')[1]},i/30);
   if(!ff.stdin.write(Buffer.from(d,'base64'))) await new Promise(r=>ff.stdin.once('drain',r)); }
  ff.stdin.end(); await new Promise(r=>ff.on('close',r)); await p.close(); console.log('done',ep);
 }
 await b.close();})();
