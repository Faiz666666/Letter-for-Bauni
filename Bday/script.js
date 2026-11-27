const PREVIEW_MODE = false;
const UNLOCK_AT = new Date('2026-12-02T00:00:00+05:30');

const LETTER = "Happy birthday meri pyari si behn ki lodi aur merko ni pata me kya likhu but me likh rha hu kyuki me tere se boht pyar krta hu aur tu bss meri h or meri hi rehna baaki sab me sambhaal lunga mommy jiiii I love you soo much meri kuchupuchu me tere se kitna pyar krta hu bc merko khud ni pata merko bss itna pata h me boht zyada hi krta hu or humesha bss tere saath rehna chahta hu kuch bhi hojaye fir kyuki tu tu h yrr tu mera sab kuch h tu meri jaan h mera baccha h loml h meri detective kuchupuchu h, merko ni pata me or kya likhu bss yaad rakhna ki I LOVE YOU SO MUCH AND YOU ARE MY BABY";

const reasons = [  // "Things I love about you" cards. Add more freely.
  {t:'YOUR LAUGH', d:"Tujhe kabhi haste hue nhi dekha but suna h or tu boht achi lagti h haste hue toh plzz hasti rahiyo humesha"},
  {t:'YOUR RANDOMNESS', d:"Jab tu koi bhi random reel merko bhejti h i love that so much(For ex: Sheru bhai, ek gunah or sahi)"},
  {t:'THE WAY YOU ARE', d:"You are just perfect, or kuch bolne ki zarurat nhi h"},
  {t:'THE LITTLE THINGS', d:"When u give me pucchi's without asking, when you say i love you.......etc"},
  {t:'MY BAUNI', d:"I know tu bauni nhi h but me toh fir bhi kahunga"},
  {t:'MY NOOR SE BHARA TAARA', d:"Tu meri h bss meri or kisi ki nhi Samjhiiiiiiiii?😡😡"},
  {t:'MY DETECTIVE KUCHUPUCHU', d:"Repost dekhke madam jii sab bata deti hain meri detective kuchupuchu"},
];

const whyLines = [
  ["I don't know."],["Why do I love you?"],
  ["Not because there aren't things I love about you. There are too many."],
  ["Because if I give myself one reason..."],["...that reason could someday disappear."],
  ["But the love?"],["I never want that to disappear."],["So I stopped trying to find a reason."],
  ["I just love you.","hot"],["And I hope you always know that."]
];

const SECRET = { question:'I love you', right:'Exactly detective kuchupuchu.', wrong:'Bhag bkl galat h.' };
const eggs = [  // hidden objects: where (section id), position, message
  {ch:'★', sec:'home',   x:'12%', y:'22%', msg:'Milgya meri mumma ji ko ek star, but aap toh khud ek star ho bacchu'},
  {ch:'♡', sec:'story',  x:'88%', y:'12%', msg:'Happy Birthday meri kuchupuchu mumma jii i love you sooo much'},
  {ch:'☾', sec:'memes',  x:'92%', y:'85%', msg:'Tadban tadban... Tadap-tadap ke maara! Le let ke maara, khade hoke maara, let ke maara, saare maara... Mujhse taraan jaran maaraan taraan karan, Billion-trillion dollars!'},
  {ch:'👺', sec:'old',    x:'4%',  y:'90%', msg:'Goblin was here, Your Raja beta approves. Hehehehw '},
  {ch:'BKL',sec:'final',  x:'6%',  y:'12%', msg:'BKL hnn tu hi h meri kuchupuchu mumma jii Happy birthday again '},
];
const FINAL_SURPRISE = 'Meri mumma jiii yrr i love you sooo muchhh merko or kuch ni pata bss itna pata h ki aapse pyar krta hu mumma ji mere saath rehna humesha pilijjj haina humesha saath rahenge or me aapko khub pareshan krunga hehehehw Kyuki yrr mumma ji, I LOVE YOU SOOOOOO MUCHHHHH MERI MUMMAAAAA JIII I LOVE YOUUUUUUUUUUUUUUUUUUUUUU MERI KUCHUPUCHU MUMMA';
// Mini-games (optional, not wired yet): quiz / memory / hearts / choose-one
// Quiz format: {q, o:[options], a:indexOfCorrect}
const quizzes = {
  knowUs:[{q:'What was the first message that i sent you?',o:['Yoo, You Aditi?',"Hello, are you Sarah's frnd","Hiii, You must be Sarah's frnd"],a:2},{q:'What is officially the absolute best part of my day?',o:['Seeing you smile',"You giving me pucchi's",'A&B'],a:2}  /* CONFIRM correct answer */,{q:'If scientists discovered a new star today, what should they name it?',o:['A dih ti','Nebula','Proxima'],a:0}  /* CONFIRM correct answer */],
  memory:[{q:'When did you follow me for the first time?',o:['25th june 2026','24th june 2026','26th june 2026'],a:0},{q:'When we were discussing our relationship start date, one was 6/7/26 what was the other one?',o:['9/11/2026','11/9/2026','14/9/2026'],a:0}  /* CONFIRM correct answer */],
  hearts:5,  // how many hidden hearts to scatter across the site
  chooseOne:[
    {a:'Shift to Korea',b:'Shift to New zealand',ra:'Merko NZ jaana h yrr mumma',rb:'Good Choice hehehehw'},
    {a:'Cheat on me to make my life longer',b:"Don't cheat but i will live lesser",ra:'Badtameez',rb:'Good choice kuch bhi hojaye mumma yr bss cheat na krna plzz, saari galtiya maaf kr dunga me bss cheating ko chhodke'}]
};
const SECRET_SITE_URL = 'https://faiz666666.github.io/Letter-for-Bauni/Bday/Secret/'; // opens in a new tab after the right answer
const GAME_WIN = 'Okay detective kuchupuchu, you really do know us.';
// =====================================

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const toast = m => { const t=$('#toast'); t.textContent=m; t.classList.add('on'); clearTimeout(toast.h); toast.h=setTimeout(()=>t.classList.remove('on'),3200); };

function burst(e){ if(calm) return; for(let i=0;i<14;i++){ const s=document.createElement('span'); s.className='pop'; s.textContent='♡';
  s.style.cssText=`left:${e.clientX}px;top:${e.clientY}px;color:#D58A9E;--x:${Math.random()*240-120}px;--y:${Math.random()*-220-20}px`;
  document.body.append(s); setTimeout(()=>s.remove(),1200);} }

// Stars: one canvas, drawn once (twinkle via slow redraw only if motion allowed)
(function(){ const c=$('#stars'),x=c.getContext('2d'); let S=[];
  const size=()=>{c.width=innerWidth;c.height=innerHeight;S=Array.from({length:140},()=>({x:Math.random()*c.width,y:Math.random()*c.height,r:Math.random()*1.3+.2,p:Math.random()*6}))};
  const draw=t=>{x.clearRect(0,0,c.width,c.height);S.forEach(s=>{x.globalAlpha=.4+.6*Math.abs(Math.sin(t/1800+s.p));x.fillStyle='#F2DDE3';x.beginPath();x.arc(s.x,s.y,s.r,0,7);x.fill()});if(!calm)setTimeout(()=>requestAnimationFrame(draw),90)};
  addEventListener('resize',size);size();requestAnimationFrame(draw);})();

// Countdown / unlock
function unlock(){ $('#lock').hidden=true; $('#site').hidden=false; init(); }
if(PREVIEW_MODE || Date.now()>=UNLOCK_AT) unlock(); else {
  const U=[['DAYS',864e5],['HOURS',36e5],['MINUTES',6e4],['SECONDS',1e3]];
  const tick=()=>{ let d=UNLOCK_AT-Date.now(); if(d<=0){ clearInterval(iv); $('#lock').style.transition='opacity 2s'; $('#lock').style.opacity=0; setTimeout(unlock,2000); return; }
    $('#cd').innerHTML=U.map(([n,m])=>{const v=Math.floor(d/m);d-=v*m;return `<div>${String(v).padStart(2,'0')}<small>${n}</small></div>`}).join(''); };
  const iv=setInterval(tick,1000); tick();
}

function init(){
  // Music (never autoplays; user opt-in)
  const a=$('#song'), mb=$('#music');
  mb.onclick=()=>{ const on=a.paused; (on?a.play():Promise.resolve(a.pause())).then(()=>{mb.textContent=on?'♫ MUSIC · ON':'♫ MUSIC · OFF';mb.setAttribute('aria-pressed',on)}).catch(()=>toast('Add assets/music/harleys-in-hawaii.mp3 to play music.')); };
  // Nav
  const m=$('#menu'), b=$('#burger');
  b.onclick=()=>{const o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)}; m.onclick=e=>{if(e.target.tagName==='A'){m.classList.remove('open');b.setAttribute('aria-expanded',false)}};
  // Letter
  $('#letterText').textContent=LETTER;
  $('#openLetter').onclick=()=>{$('#letterModal').hidden=false;$('#letterModal .x').focus()};
  // Cards
  $('#cards').innerHTML=reasons.map(r=>`<button class="card" aria-expanded="false"><b>${r.t}</b><p>${r.d}</p></button>`).join('');
  $$('.card').forEach(c=>c.onclick=()=>{const o=c.classList.toggle('open');c.setAttribute('aria-expanded',o)});
  $$('[data-close]').forEach(x=>x.onclick=()=>x.closest('[role=dialog]').hidden=true);
  addEventListener('keydown',e=>{if(e.key==='Escape')$$('[role=dialog]').forEach(d=>d.hidden=true)});
  // Why: slow reveal
  $('#whyLines').innerHTML=whyLines.map(l=>`<p class="ln ${l[1]||''}">${l[0]}</p>`).join('');
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.6});
  $$('.ln').forEach(l=>io.observe(l));
  // Secret question (answer lives only in config, never shown)
  const check=()=>{const v=$('#ans').value.trim().toLowerCase().replace(/[^a-z ]/g,'');const ok=v===SECRET.question.toLowerCase();$('#res').textContent=ok?SECRET.right:SECRET.wrong;$('#door').hidden=!ok;if(ok)burst({clientX:innerWidth/2,clientY:innerHeight/2});};
  $('#door').onclick=()=>/^https?:/.test(SECRET_SITE_URL)?window.open(SECRET_SITE_URL,'_blank','noopener'):toast('This door opens soon…');
  $('#go').onclick=check; $('#ans').onkeydown=e=>{if(e.key==='Enter')check()};
  // Easter eggs
  eggs.forEach(g=>{const s=document.getElementById(g.sec);if(!s)return;const b=document.createElement('button');b.className='egg';b.textContent=g.ch;b.setAttribute('aria-label','A hidden thing');b.style.left=g.x;b.style.top=g.y;
    b.onclick=e=>{burst(e);toast(g.msg);b.style.opacity=.15};s.append(b)});
  // Reels: full-screen button + only one reel plays at a time
  $$('.reel .fs').forEach(btn=>btn.onclick=()=>{const v=btn.parentNode.querySelector('video');
    const f=v.requestFullscreen||v.webkitRequestFullscreen||v.webkitEnterFullscreen; if(f){const r=f.call(v); if(r&&r.catch)r.catch(()=>{});}});
  $$('.reel video').forEach(v=>v.addEventListener('play',()=>$$('.reel video').forEach(o=>{if(o!==v)o.pause()})));
  // Final
  $('#last').onclick=e=>{burst(e);$('#lastMsg').textContent=FINAL_SURPRISE;e.target.hidden=true};

  // Chat bubbles animate in when seen
  new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('go');o.unobserve(e.target)}}),{threshold:.4}).observe($('.chat'));
  // Games
  const gb=$('#gameBody'), gm=$('#gameModal'); const open=html=>{gb.innerHTML=html;gm.hidden=false;};
  function quiz(list){ let i=0,s=0; const step=()=>{ if(i>=list.length){open(`<h3>${s}/${list.length}</h3><p>${s===list.length?GAME_WIN:'Not bad. Try again?'}</p>`);return;}
      const q=list[i]; open(`<p class="small">${i+1} / ${list.length}</p><h3>${q.q}</h3>`+q.o.map((t,k)=>`<button class="btn opt" data-k="${k}">${t}</button>`).join(''));
      $$('.opt').forEach(b=>b.onclick=()=>{ if(+b.dataset.k===q.a){s++;b.textContent+=' ✓'}else{b.textContent+=' ✗'} $$('.opt').forEach(x=>x.disabled=true); setTimeout(()=>{i++;step()},700)}); }; step(); }
  function choose(list){ let i=0; const step=()=>{ if(i>=list.length){open('<h3>Chosen.</h3><p>Good choices.</p>');return;} const c=list[i];
      open(`<h3>Choose one.</h3><button class="btn opt" data-k="a">${c.a}</button><button class="btn opt" data-k="b">${c.b}</button>`);
      $$('.opt').forEach(b=>b.onclick=()=>{open(`<p class="hand">${c['r'+b.dataset.k]||c.reply||''}</p>`);setTimeout(()=>{i++;step()},1400)}); }; step(); }
  let found=0, planted=false;
  function hearts(){ const n=quizzes.hearts; if(!planted){ planted=true; const secs=$$('#site section'); for(let k=0;k<n;k++){ const s=secs[Math.floor(Math.random()*secs.length)],b=document.createElement('button');
      b.className='egg heart';b.textContent='♡';b.setAttribute('aria-label','Hidden heart');b.style.left=(8+Math.random()*84)+'%';b.style.top=(8+Math.random()*84)+'%';
      b.onclick=e=>{burst(e);b.remove();found++;$('#heartCount').textContent=`Hearts found: ${found} / ${n}`;if(found===n)toast('All hearts found. Obviously.')};s.append(b);} }
    $('#heartCount').textContent=`Hearts found: ${found} / ${n}. They're scattered around the site.`; toast('Hidden hearts are now live. Go scroll.'); }
  $$('[data-game]').forEach(b=>b.onclick=()=>{const g=b.dataset.game; g==='hearts'?hearts():g==='chooseOne'?choose(quizzes.chooseOne):quiz(quizzes[g])});
}
