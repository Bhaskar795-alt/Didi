const $=s=>document.querySelector(s),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const show=id=>{scene=id;document.querySelectorAll('.scene').forEach(s=>s.classList.toggle('on',s.id==id))};
let scene='code',pin='',busy=false,AC;
const OK='cml5YTEyMjU=';
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const hl=s=>esc(s).replace(/(\/\/.*)$/gm,'<i class=c>$1</i>').replace(/("[^"]*")/g,'<i class=s>$1</i>').replace(/\b(const|function|async|await|return|if|new)\b/g,'<i class=k>$1</i>');
async function typeIn(sec,txt){const el=$(sec+' .term');for(let i=0;i<=txt.length;i+=2){el.innerHTML=hl(txt.slice(0,i))+'<b class=cur></b>';el.scrollTop=el.scrollHeight;await sleep(16)}await sleep(900)}
const CODE1=`// riya-day.js   (2:00 AM)
const gift = new Surprise("Didu");
gift.add("stars", 100);
gift.add("clouds", "soft");
gift.add("hearts", Infinity);

async function build() {
  await gift.wrap("with love");
  if (!gift.ready) return fixBug();
  return gift.lock("secret pin");
}
build(); // why am i awake...`;
const CODE2=`$ git push origin main
> unlocking surprise for Riya (Didu)...

const sky = new Night("purple");
sky.add("stars", "clouds", "petals");
sky.portrait("riya.jpg").glow();
sky.name("RIYA (DIDU)");
sky.letter("from Geto");
sky.play(); // ready 💗`;
function ctx(){AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state=='suspended')AC.resume()}
function tone(f,t,d,ty='sine',v=.12){try{const o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime+t;o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(AC.destination);o.start(s);o.stop(s+d)}catch(e){}}
function heart(n=1,pool=['💗','💖','💜','🌸','✨']){for(let i=0;i<n;i++)setTimeout(()=>{const h=document.createElement('div');h.className='heart';h.textContent=pool[Math.random()*pool.length|0];h.style.left=Math.random()*96+'vw';h.style.fontSize=14+Math.random()*20+'px';h.style.setProperty('--d',4+Math.random()*4+'s');document.body.appendChild(h);setTimeout(()=>h.remove(),8500)},i*60)}
function paint(){document.querySelectorAll('.dots i').forEach((d,i)=>d.classList.toggle('f',i<pin.length))}
let au=false;function unlockAudio(){if(au)return;au=true;const a=$('#bgm');a.muted=true;a.play().then(()=>{a.pause();a.currentTime=0;a.muted=false}).catch(()=>{a.muted=false})}
function press(k){if(busy||scene!='lock')return;ctx();unlockAudio();tone(900,0,.06,'triangle',.05);if(k=='b')pin=pin.slice(0,-1);else if(pin.length<4)pin+=k;paint();$('#err').textContent='';if(pin.length==4)check()}
async function check(){busy=true;await sleep(200);
 if(btoa('riya'+pin)==OK){
  [659,784,988,1319,1568,1976].forEach((f,i)=>tone(f,i*.09,.9,'sine',.13));heart(30);
  $('.phone').classList.add('unlock');{const a=$('#bgm');a.currentTime=0;a.play().catch(()=>{on=false;$('#mus').textContent='🔇'})}
  await sleep(1000);show('code2');await typeIn('#code2',CODE2);show('sky');startSky();
 }else{
  tone(170,0,.3,'sawtooth',.08);navigator.vibrate&&navigator.vibrate(200);
  $('#err').innerHTML='Oops! Wrong PIN 😝<br>Try Again, D दुनिया!';
  const p=$('.phone');p.classList.add('shake');await sleep(600);p.classList.remove('shake');pin='';paint();busy=false}}
function startSky(){$('#sky').classList.add('go');setInterval(()=>{heart(1);const p=document.createElement('div');p.className='petal';p.style.left=Math.random()*100+'vw';p.style.setProperty('--dx',(Math.random()*120-60)+'px');p.style.animationDuration=6+Math.random()*5+'s';$('#sky').appendChild(p);setTimeout(()=>p.remove(),11500)},700)}
const pad=$('#pad');
['1','2','3','4','5','6','7','8','9','','0','b'].forEach(k=>{if(!k){pad.appendChild(document.createElement('div'));return}const b=document.createElement('button');b.textContent=k=='b'?'⌫':k;b.onclick=()=>press(k);pad.appendChild(b)});
addEventListener('keydown',e=>{if(/^\d$/.test(e.key))press(e.key);else if(e.key=='Backspace')press('b')});
for(let i=0;i<70;i++){const s=document.createElement('div'),z=1+Math.random()*2.5;s.className='star';s.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*75}%;width:${z}px;height:${z}px;animation-delay:${Math.random()*3}s`;$('#sky').prepend(s)}
const clk=()=>{const d=new Date();$('#clk').textContent=d.getHours()%12||12;$('#clk').textContent+=':'+String(d.getMinutes()).padStart(2,'0')};clk();setInterval(clk,10000);
let on=true;$('#mus').onclick=()=>{const a=$('#bgm');on=!on;on?a.play().catch(()=>{}):a.pause();$('#mus').textContent=on?'🎵':'🔇'};
$('#lbtn').onclick=()=>$('#letter').classList.add('on');$('#cls').onclick=()=>$('#letter').classList.remove('on');
setInterval(()=>scene=='lock'&&heart(1),900);
(async()=>{await typeIn('#code',CODE1);show('lock');heart(8)})();
