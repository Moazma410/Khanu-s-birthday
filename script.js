
const COLORS=['#ffd23f','#ff5d73','#2ee6c5','#8f7bff','#ff9f43'];
const cv=document.getElementById('fx'),cx=cv.getContext('2d');let bits=[],running=false;
function size(){cv.width=innerWidth;cv.height=innerHeight}size();addEventListener('resize',size);
function burst(x,y,n){
  for(let i=0;i<n;i++){const a=Math.random()*6.283,v=2+Math.random()*10;
    bits.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-3,s:4+Math.random()*7,c:COLORS[i%COLORS.length],life:80+Math.random()*60});}
  if(!running){running=true;requestAnimationFrame(draw)}
}
function draw(){
  cx.clearRect(0,0,cv.width,cv.height);
  bits=bits.filter(b=>b.life-->0);
  for(const b of bits){b.vx*=.97;b.vy=b.vy*.97+.22;b.x+=b.vx;b.y+=b.vy;cx.fillStyle=b.c;cx.fillRect(b.x,b.y,b.s,b.s*.6)}
  if(bits.length)requestAnimationFrame(draw);else running=false;
}
let audio;
function ctx(){try{audio=audio||new (window.AudioContext||window.webkitAudioContext)();audio.resume();return audio}catch(e){return null}}
function tone(f,at,len){
  const a=ctx();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+at;
  o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.2,t);g.gain.exponentialRampToValueAtTime(.001,t+len);
  o.connect(g).connect(a.destination);o.start(t);o.stop(t+len);
}
function boom(){
  const a=ctx();if(!a)return;const n=a.sampleRate,buf=a.createBuffer(1,n,n),d=buf.getChannelData(0);
  for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);
  const s=a.createBufferSource(),f=a.createBiquadFilter();s.buffer=buf;f.type='lowpass';f.frequency.value=700;s.connect(f).connect(a.destination);s.start();
}
function happyTune(){
  const G=392,A=440,B=494,C=523,D=587,E=659,F=698,G2=784;
  const notes=[[G,.75],[G,.25],[A,1],[G,1],[C,1],[B,2],[G,.75],[G,.25],[A,1],[G,1],[D,1],[C,2],[G,.75],[G,.25],[G2,1],[E,1],[C,1],[B,1],[A,2],[F,.75],[F,.25],[E,1],[C,1],[D,1],[C,2]];
  let t=0;for(const [f,l] of notes){tone(f,t,l*.42);t+=l*.42}
}

// mini hearts + glitter on every page
const deco=document.createElement('div');deco.className='deco';deco.setAttribute('aria-hidden','true');
for(let i=0;i<60;i++){
  const e=document.createElement('i'),heart=i<22;
  e.textContent=heart?'♥':'✦';if(!heart)e.className='gl';
  e.style.cssText=`left:${Math.random()*98}%;top:${heart?0:Math.random()*98}%;color:${heart?['#ff5d73','#ff8fab'][i%2]:['#fff','#ffd23f','#2ee6c5'][i%3]};font-size:${8+Math.random()*12}px;opacity:.7;animation-duration:${heart?12+Math.random()*14:1.5+Math.random()*2.5}s;animation-delay:-${Math.random()*20}s`;
  deco.append(e);
}
document.body.append(deco);
addEventListener('pointerdown',ev=>{
  for(let i=0;i<5;i++){const e=document.createElement('span');e.className='trail';e.textContent=i%2?'♥':'✦';
    e.style.cssText=`left:${ev.clientX+Math.random()*40-24}px;top:${ev.clientY+Math.random()*40-24}px;color:${COLORS[i]}`;
    document.body.append(e);setTimeout(()=>e.remove(),800);}
});
