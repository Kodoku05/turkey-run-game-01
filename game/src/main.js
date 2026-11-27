import { W,H,EFFECTS } from './config.js';
import { createInput } from './input.js';
import { Sound } from './audio.js';
import { createWorld,updateWorld } from './world.js';
import { render,buttons } from './render.js';
import { makeShot } from './shots.js';
const canvas=document.querySelector('#game'),c=canvas.getContext('2d',{alpha:false});
function resize(){const dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(innerWidth*dpr);canvas.height=Math.round(innerHeight*dpr);}
addEventListener('resize',resize);resize();
const q=new URLSearchParams(location.search),seed=Number(q.get('seed')||7),sound=new Sound();
let world=createWorld(seed),state='title',best=0,accumulator=0,last=0,shotFrames=0;
try{best=Number(localStorage.getItem('gobble-run-best')||0);sound.muted=localStorage.getItem('gobble-run-muted')==='true';}catch{}
const input=createInput(canvas,()=>{sound.start().catch(()=>{});});
const shotName=q.get('shot'),shot=['cover','title','kitchen','escaped'].includes(shotName);
if(shot){const staged=makeShot(shotName,seed);world=staged.world;state=staged.state;best=9840;}
function save(){try{localStorage.setItem('gobble-run-best',String(best));localStorage.setItem('gobble-run-muted',String(sound.muted));}catch{}}
function start(){world=createWorld(seed);state='playing';accumulator=0;sound.effect('click');}
function action(id){
  if(id==='mute'){sound.toggle();sound.effect('click');save();return;}
  sound.effect('click');if(id==='start'||id==='restart')start();else if(id==='pause'&&state==='playing')state='paused';else if(id==='resume'||id==='pause'&&state==='paused')state='playing';else if(id==='title')state='title';
}
addEventListener('blur',()=>{if(state==='playing'&&!shot)state='paused';});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='playing'&&!shot)state='paused';});
let selftest=q.has('selftest'),testFrames=0,testRealStart=performance.now();
if(selftest){
  start();sound.test().catch(()=>{});
  const timer=setInterval(()=>{
    if(state==='playing')for(let n=0;n<2;n++){
      updateWorld(world,1/60,{jump:testFrames%65===0,duck:testFrames%230>200,pace:1,flap:false,pointerY:null},sound);testFrames++;
    }
    sound.tick(world.stage,true);
  },1000/30);
  setTimeout(()=>{
    clearInterval(timer);
    const result={...sound.report(),scriptedFrames:testFrames,distance:Number(world.distance.toFixed(2)),score:world.score,effectsExpected:EFFECTS.length};
    window.__selftest=JSON.stringify(result);document.querySelector('#diagnostics').textContent=window.__selftest;document.title='SELFTEST '+window.__selftest;selftest=false;
  },4000);
}
function paint(){c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);render(c,world,state,best,sound.muted);}
function loop(timestamp){
  const dt=Math.min((timestamp-(last||timestamp))/1000,.08);last=timestamp;
  if(!shot){
    if(input.hit('KeyM'))action('mute');if(input.hit('KeyP','Escape')){if(state==='playing')state='paused';else if(state==='paused')state='playing';}
    if(input.hit('Enter')){if(state==='title'||state==='caught'||state==='escaped')start();else if(state==='paused')state='playing';}
    let clickedUI=false;
    if(input.mouse.clicked){const b=[...buttons].reverse().find(b=>input.mouse.x>=b.x&&input.mouse.x<=b.x+b.w&&input.mouse.y>=b.y&&input.mouse.y<=b.y+b.h);if(b){action(b.id);clickedUI=true;}}
    const controls=input.controls();if(clickedUI){controls.jump=false;controls.flap=false;}
    if(state==='playing'&&!selftest){
      accumulator+=dt;let first=true;
      while(accumulator>=1/60){
        const ctl=selftest?{jump:testFrames%65===0,duck:testFrames%230>200,pace:1,flap:false,pointerY:null}:{...controls,jump:first&&controls.jump};
        updateWorld(world,1/60,ctl,sound);testFrames++;first=false;accumulator-=1/60;
        if(world.ended){state=world.ended;best=Math.max(best,world.score);save();break;}
      }
    }else accumulator=0;
    sound.tick(world.stage,state==='playing');
    input.frame();
  }
  paint();if(shot&&++shotFrames>=2)window.__shotReady=true;
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
