import { GROUND, FINISH, PX_PER_M, clamp, stageAt } from './config.js';
import { seeded } from './random.js';
export function createWorld(seed=7){
  const random=seeded(seed), entities=[];
  for(let stage=0;stage<3;stage++){
    const types=stageAt(stage*400).hazards;
    for(let m=stage*400+36;m<(stage+1)*400-14;m+=29+random()*14){
      const type=types[Math.floor(random()*types.length)];
      entities.push({type,m,y:type==='knife'?GROUND-98:type==='fallknife'?GROUND-210:GROUND,phase:random()*6,done:false,near:false});
      for(let j=0;j<3;j++)entities.push({type:'corn',m:m+10+j*3.5,y:GROUND-52-(j===1?16:0),phase:random()*6,done:false});
      if(random()<.65)entities.push({type:'berry',m:m+19,y:GROUND-85,phase:0,done:false});
      if(random()<.22)entities.push({type:'chili',m:m+23,y:GROUND-55,phase:0,done:false});
    }
    entities.push({type:'feather',m:stage*400+285,y:GROUND-170,phase:0,done:false});
  }
  return { seed,random,entities,distance:0,time:0,score:0,bonus:0,corn:0,nearMisses:0,lives:3,gap:72,stage:0,
    player:{x:385,y:GROUND,vy:0,jumps:0,duck:false}, particles:[],popups:[],shake:0,invincible:0,boost:0,mud:0,
    lungeAt:8,lunge:0,lungeWarn:0,lungeResolved:false,flapAt:0,ended:null,stageFlash:3,wasAir:false };
}
export function popup(w,text,x,y,color='#fff2cc'){w.popups.push({text,x,y,life:1.5,color});}
export function burst(w,x,y,color,count=12){for(let i=0;i<count;i++)w.particles.push({x,y,vx:(w.random()-.5)*210,vy:-40-w.random()*210,life:.6+w.random()*.6,color,size:2+w.random()*5});}
function hit(w,audio,amount=25){
  if(w.invincible>0)return;w.gap-=amount;w.invincible=1.15;w.shake=12;audio.effect('hit');burst(w,w.player.x,w.player.y-65,'#ffda79',18);popup(w,'MY FEATHERS!',w.player.x+25,w.player.y-150,'#fff2cc');
}
function near(w,audio,x,y){w.nearMisses++;w.bonus+=50;popup(w,'CLOSE ONE! +50',x,y,'#ffcf58');audio.effect('near');}
export function updateWorld(w,dt,input,audio){
  if(w.ended)return;
  w.time+=dt;w.invincible=Math.max(0,w.invincible-dt);w.boost=Math.max(0,w.boost-dt);w.mud=Math.max(0,w.mud-dt);w.shake=Math.max(0,w.shake-dt*30);w.stageFlash=Math.max(0,w.stageFlash-dt);
  const p=w.player;const oldStage=w.stage;
  w.stage=Math.min(2,Math.floor(w.distance/400));if(oldStage!==w.stage){w.stageFlash=3;popup(w,stageAt(w.distance).name,640,270);audio.effect('oven');}
  const speed=(18+input.pace*3+(w.boost>0?9:0))*(w.mud>0?.55:1);
  w.distance=Math.min(FINISH,w.distance+speed*dt);w.gap=clamp(w.gap+dt*(input.pace>0?1.7:input.pace<0?-1.9:-.4)+(w.boost>0?dt*3:0),0,100);
  p.duck=!!input.duck && p.y>=GROUND-1;
  if((input.jump || (input.flap && w.time>w.flapAt)) && p.jumps<2 && !p.duck){
    audio.effect(p.jumps?'flap':'jump');p.vy=p.jumps?-510:-560;p.jumps++;w.flapAt=w.time+.32;burst(w,p.x-30,p.y-20,'#eed5a2',4);
  }
  p.vy+=1380*dt;
  if(input.pointerY!==null && p.y<GROUND)p.vy+=clamp((input.pointerY-(p.y-65))*.8,-95,95)*dt;
  p.y+=p.vy*dt;
  if(p.y>=GROUND){if(w.wasAir)audio.effect('land');p.y=GROUND;p.vy=0;p.jumps=0;w.wasAir=false;}else w.wasAir=true;
  if(w.time>=w.lungeAt && w.lungeWarn===0 && w.lunge===0){w.lungeWarn=1.05;w.lungeResolved=false;audio.effect('grunt');}
  if(w.lungeWarn>0){w.lungeWarn=Math.max(0,w.lungeWarn-dt);if(w.lungeWarn===0)w.lunge=.65;}
  else if(w.lunge>0){
    w.lunge=Math.max(0,w.lunge-dt);
    if(w.lunge<.29 && !w.lungeResolved){w.lungeResolved=true;if(p.y<GROUND-45||p.duck)near(w,audio,p.x-20,p.y-170);else hit(w,audio,34);}
    if(w.lunge===0)w.lungeAt=w.time+8.5;
  }
  for(const e of w.entities){
    if(e.done)continue;const x=p.x+(e.m-w.distance)*PX_PER_M;
    if(x < -100){e.done=true;continue;}if(x>1400)continue;
    if(e.type==='fallknife'){e.y=GROUND-290+((w.time*140+e.phase*50)%330);}
    if(e.type==='oven'){e.open=Math.sin(w.time*2+e.phase)>.0;if(e.open&&!e.sounded&&Math.abs(x-p.x)<340){audio.effect('oven');e.sounded=true;}if(!e.open)e.sounded=false;}
    const pickup=['corn','berry','chili','feather'].includes(e.type);
    const top=p.y-(p.duck?48:125),bottom=p.y-8;
    if(pickup){
      if(Math.abs(x-p.x)<43 && e.y>top-15 && e.y<bottom+15){e.done=true;audio.effect('corn');burst(w,x,e.y,'#ffce58',8);
        if(e.type==='corn'){w.corn++;w.bonus+=25;w.gap=clamp(w.gap+9,0,100);}
        if(e.type==='berry'){w.bonus+=75;popup(w,'BERRY NICE! +75',x,e.y-35);}
        if(e.type==='chili'){w.boost=3.8;w.bonus+=50;popup(w,'HOT FOOT!',x,e.y-40,'#ffbd6b');}
        if(e.type==='feather'){w.lives=Math.min(5,w.lives+1);w.bonus+=100;popup(w,'EXTRA FEATHER!',x,e.y-35);}
      }continue;
    }
    if(['knife','fallknife'].includes(e.type)){
      if(!e.sounded&&x<p.x+300){audio.effect('knife');e.sounded=true;}
      if(Math.abs(x-p.x)<48 && e.y>top-7 && e.y<bottom+5){hit(w,audio,27);e.struck=true;}
      if(x<p.x-52 && !e.near){e.near=true;if(!e.struck && Math.abs(e.y-(p.y-65))<175)near(w,audio,p.x+40,p.y-150);}
    }else if(e.type==='mud'){
      if(Math.abs(x-p.x)<65 && p.y>=GROUND-3){if(!e.struck){w.gap-=13;popup(w,'STICKY SITUATION',p.x,p.y-150);e.struck=true;}w.mud=.65;}
    }else {
      const height={fence:91,hay:65,crate:71,stalk:77,oven:112,pot:65}[e.type]??70;
      if(Math.abs(x-p.x)<(e.type==='oven'?68:51) && p.y>GROUND-height+10){if(e.type!=='oven'||e.open)hit(w,audio,e.type==='oven'?32:23);}
    }
  }
  if(w.gap<=0){w.lives--;w.gap=57;w.invincible=2;w.shake=17;audio.effect('hit');burst(w,p.x,p.y-80,'#ffd777',28);popup(w,'ONE FEATHER DOWN!',p.x+70,p.y-150);if(w.lives<=0){w.ended='caught';audio.effect('caught');}}
  if(w.distance>=FINISH && !w.ended){w.ended='escaped';w.bonus+=500;audio.effect('win');burst(w,p.x,p.y-100,'#ffc851',40);}
  if(w.random()<dt*18 && p.y===GROUND)w.particles.push({x:p.x-27,y:GROUND-5,vx:-60-w.random()*45,vy:-20,life:.4,color:'#d8b77a',size:3});
  for(const a of w.particles){a.life-=dt;a.x+=a.vx*dt;a.y+=a.vy*dt;a.vy+=300*dt;}w.particles=w.particles.filter(a=>a.life>0);
  for(const a of w.popups){a.life-=dt;a.y-=dt*26;}w.popups=w.popups.filter(a=>a.life>0);
  w.score=Math.floor(w.distance)+w.bonus;
}
