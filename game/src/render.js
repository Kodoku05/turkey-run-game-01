import { C,W,H,GROUND,STAGES,FINISH,PX_PER_M,clamp } from './config.js';
import { ellipse,line,round,turkey,farmer,prop,feather,corn,knife } from './sprites.js';
export const buttons=[];
function text(c,s,x,y,size=20,color=C.ink,weight=700,align='left'){c.fillStyle=color;c.font=`${weight} ${size}px "Trebuchet MS",sans-serif`;c.textAlign=align;c.fillText(s,x,y);}
function tracked(c,s,x,y,size=13,color=C.ink,spacing=2){c.fillStyle=color;c.font=`800 ${size}px "Trebuchet MS",sans-serif`;c.textAlign='left';for(const ch of s){c.fillText(ch,x,y);x+=c.measureText(ch).width+spacing;}}
function button(c,label,x,y,w=180,kind='primary',id=label){
  const light=kind==='light';round(c,x,y+5,w,49,11,light?'#b6ac85':'#172e29');round(c,x,y,w,49,11,light?C.cream:C.ink);
  text(c,label,x+w/2,y+31,16,light?C.ink:C.cream,800,'center');buttons.push({id,x,y,w,h:54});
}
function cloud(c,x,y,s=1){c.save();c.globalAlpha=.25;ellipse(c,x,y,65*s,17*s,C.cream);ellipse(c,x-25*s,y-8*s,30*s,20*s,C.cream);ellipse(c,x+20*s,y-13*s,35*s,23*s,C.cream);c.restore();}
function tree(c,x,y,s=1,color='#a56c39'){
  c.save();c.translate(x,y);c.scale(s,s);line(c,0,0,0,-127,'#725035',10);line(c,0,-65,-37,-103,'#725035',6);line(c,0,-84,30,-125,'#725035',6);
  ellipse(c,-30,-139,44,42,color);ellipse(c,18,-154,51,47,color);ellipse(c,49,-125,32,40,color);ellipse(c,-5,-113,52,39,color);c.restore();
}
function barn(c,x,y,s=1){
  c.save();c.translate(x,y);c.scale(s,s);round(c,-115,-145,230,145,2,'#a44b35');c.fillStyle='#753d30';c.beginPath();c.moveTo(-133,-145);c.lineTo(0,-235);c.lineTo(133,-145);c.closePath();c.fill();
  line(c,-120,-145,0,-224,'#e7b17b',6);line(c,0,-224,120,-145,'#e7b17b',6);for(let i=-100;i<110;i+=20)line(c,i,-139,i,-4,'#b45a3b',2);
  round(c,-42,-103,84,103,2,'#77412e');line(c,-42,-103,-42,0,'#f1d29b',5);line(c,42,-103,42,0,'#f1d29b',5);line(c,-42,-103,42,-103,'#f1d29b',5);line(c,-38,-98,38,-3,'#dca573',4);line(c,38,-98,-38,-3,'#dca573',4);
  round(c,-18,-172,36,32,2,'#e7be86');round(c,-13,-168,26,25,0,'#6c5f40');line(c,0,-168,0,-143,'#efce94',3);c.restore();
}
export function background(c,w,time=0){
  const st=STAGES[w.stage],d=w.distance;
  const grad=c.createLinearGradient(0,0,0,H);grad.addColorStop(0,st.sky);grad.addColorStop(1,w.stage===2?'#e7dbab':'#f9dc98');c.fillStyle=grad;c.fillRect(0,0,W,H);
  if(w.stage!==2){
    ellipse(c,1030,219,69,69,'#fbe0a0');ellipse(c,1030,219,54,54,'#f9d18a');
    for(let i=0;i<5;i++)cloud(c,((i*340-d*1.1)%1700+1700)%1700-150,170+(i%3)*45,.8+(i%2)*.4);
    c.fillStyle='#c79959';c.beginPath();c.moveTo(0,440);for(let x=0;x<=1280;x+=40)c.lineTo(x,375+Math.sin((x+d*.6)/240)*35);c.lineTo(1280,600);c.lineTo(0,600);c.fill();
    for(let i=-1;i<12;i++){const x=((i*150-d*2.3)%1800+1800)%1800-150;tree(c,x,491,.67+(i%3)*.1,['#b6813f','#b5843e','#ca9746'][Math.abs(i)%3]);}
    if(w.stage===0){barn(c,920-(d*2.6%1750),506,.88);line(c,45-(d*2%1400),472,320-(d*2%1400),472,'#9c7448',6);for(let i=0;i<9;i++)line(c,50+i*33-(d*2%1400),459,50+i*33-(d*2%1400),512,'#9c7448',7);}
    else {
      for(let i=-1;i<29;i++){const x=((i*60-d*3)%1740+1740)%1740-90;prop(c,{type:'stalk',y:526},x,0);}
      round(c,850-d*2%1400,380,22,157,2,'#78684a');round(c,792-d*2%1400,364,140,63,4,C.rust);text(c,'DINNER →',862-d*2%1400,404,21,C.cream,800,'center');
    }
    c.fillStyle='#d2a551';c.beginPath();c.moveTo(0,532);for(let x=0;x<=1280;x+=40)c.lineTo(x,516+Math.sin(x/100)*9);c.lineTo(1280,600);c.lineTo(0,600);c.fill();
    for(let i=0;i<18;i++){const x=((i*91-d*4)%1400+1400)%1400-60;line(c,x,557,x+8,539,'#a27e3f',2);line(c,x+5,555,x+16,548,'#a27e3f',2);}
  }else {
    // An illustrated working kitchen: tiles, hanging pans, hood and counter.
    c.fillStyle='#b6c7ae';c.fillRect(0,265,W,267);for(let x=-100;x<1380;x+=98){line(c,x-d%98,266,x-d%98,530,'#9bb39e',2);}for(let y=266;y<530;y+=54)line(c,0,y,1280,y,'#9bb39e',2);
    for(let i=0;i<5;i++){
      const x=((i*330-d*2)%1650+1650)%1650-140;
      round(c,x,291,242,17,4,'#f0d6a0');round(c,x+11,310,220,146,4,'#588b7e');line(c,x+121,317,x+121,449,'#3d6b60',3);ellipse(c,x+108,371,3,4,C.cream);ellipse(c,x+134,371,3,4,C.cream);
      round(c,x+15,262,36,29,7,'#bc6f44');round(c,x+173,246,30,45,7,'#d9c196');line(c,x+163,246,x+211,246,C.ink,6);
      line(c,x+90,174,x+235,174,C.ink,5);
      for(let j=0;j<3;j++){line(c,x+111+j*45,174,x+111+j*45,207,C.ink,4);ellipse(c,x+111+j*45,231,19,25,j%2?'#d59654':'#4e7165');ellipse(c,x+111+j*45,231,13,18,j%2?'#bc8249':'#3b594e');}
    }
    round(c,0,473,W,28,0,'#ead3a2');round(c,0,501,W,75,0,'#467466');for(let x=-50;x<1350;x+=180){round(c,x-d*3%180,515,161,55,4,'#548474');line(c,x+53-d*3%180,527,x+107-d*3%180,527,'#bad0b2',4);}
    round(c,990,190,175,39,0,'#e9d6a9');text(c,'THE LAST COURSE',1077,215,14,C.ink,800,'center');
  }
  c.fillStyle=st.ground;c.fillRect(0,GROUND,W,H-GROUND);c.fillStyle=w.stage===2?'#b4b99a':'#eac078';c.fillRect(0,GROUND,W,8);
  if(w.stage===2){for(let y=592;y<H;y+=48){for(let x=-80;x<W+80;x+=96){c.fillStyle=((x+80)/96+(y-592)/48)%2===0?'#5b7869':'#4e6a5c';c.fillRect(x-d*7%96,y,94,46);}}}
  else {for(let i=0;i<65;i++){const x=((i*73-d*10)%1360+1360)%1360;c.fillStyle=i%2?'#c18b4d':'#d4a15a';c.fillRect(x,599+(i*37)%80,3+i%4,2);}}
  // Quiet paper flecks and drifting leaves, deterministic at a given time.
  c.save();c.globalAlpha=.08;for(let i=0;i<220;i++){c.fillStyle=i%2?C.ink:C.cream;c.fillRect((i*197)%1280,(i*131)%720,1,1);}c.restore();
  if(w.stage<2)for(let i=0;i<8;i++){const x=(i*193-time*18+1400)%1400-50,y=170+(i*67+time*12)%390;ellipse(c,x,y,6,2.5,i%2?C.rust:C.gold,i+time*.3);}
}
export function hud(c,w,muted){
  round(c,25,21,1230,96,15,'#233b35');round(c,28,20,1224,89,13,C.cream);
  tracked(c,'SCORE',49,44,11,'#6b7050');text(c,String(w.score).padStart(5,'0'),48,82,31,C.ink,900);
  line(c,201,39,201,90,'#dbcca1',1.5);tracked(c,'FEATHERS',223,44,11,'#6b7050');
  for(let i=0;i<Math.max(3,w.lives);i++){feather(c,235+i*24,71,.8,i<w.lives?C.rust:'#d4c8a1',.45);}
  tracked(c,'FOREST GATE',375,44,11,'#6b7050');text(c,`${Math.ceil(FINISH-w.distance)} m to freedom`,712,44,12,C.ink,800,'right');
  round(c,375,60,337,11,5,'#ddcea6');round(c,375,60,Math.max(5,337*w.distance/FINISH),11,5,C.teal);
  [0,1,2].forEach(i=>{line(c,375+i*337/3,57,375+i*337/3,74,C.cream,2);text(c,['FARM','CORN','KITCHEN'][i],375+i*337/3,91,9,'#7b795b',800);});
  line(c,738,39,738,90,'#dbcca1',1.5);tracked(c,'FARMER GAP',761,44,11,w.gap<30?C.red:'#6b7050');text(c,w.gap<30?'TOO CLOSE!':'KEEP RUNNING',975,44,10,w.gap<30?C.red:C.darkTeal,800,'right');
  round(c,762,60,213,12,5,'#dfcdaa');round(c,762,60,Math.max(4,w.gap/100*213),12,5,w.gap<30?C.red:C.teal);text(c,`${Math.round(w.gap)} / 100`,975,91,10,C.ink,800,'right');
  button(c,muted?'♪ OFF':'♪ ON',1000,39,105,'light','mute');button(c,'Ⅱ',1121,39,103,'primary','pause');
}
function stageHeading(c,w){
  tracked(c,`CHAPTER 0${w.stage+1}  /  03`,47,155,12,C.ink,2.5);
  text(c,STAGES[w.stage].name,45,204,44,C.ink,900);tracked(c,STAGES[w.stage].subtitle,48,230,11,C.ink,1.4);
}
function drawActors(c,w){
  const p=w.player;
  for(const e of w.entities){if(e.done)continue;const x=p.x+(e.m-w.distance)*PX_PER_M;if(x>-100&&x<1400)prop(c,e,x,w.time);}
  const fx=w.farmerX??p.x-100-w.gap*2.1+(w.lunge>0?125*Math.sin(w.lunge/.65*Math.PI):0);
  ellipse(c,fx,GROUND+7,55,9,'#382e242c');farmer(c,fx,GROUND,{time:w.time,lunge:w.lunge>0||w.lungeWarn>0});
  ellipse(c,p.x,GROUND+9,50,8,'#382e2438');c.save();if(w.invincible>0&&Math.sin(w.time*25)>0)c.globalAlpha=.5;
  turkey(c,p.x,p.y,{time:w.time,air:p.y<GROUND-5,duck:p.duck});c.restore();
  if(w.lungeWarn>0){round(c,fx-37,284,157,38,7,C.red);text(c,'SPOTTED!',fx+42,310,19,C.cream,900,'center');c.fillStyle=C.red;c.beginPath();c.moveTo(fx+15,322);c.lineTo(fx+29,338);c.lineTo(fx+36,322);c.fill();}
  if(w.boost>0){for(let i=0;i<4;i++)line(c,p.x-80-i*21,p.y-43+i*12,p.x-42-i*20,p.y-43+i*12,C.gold,4);text(c,'HOT FOOT!',p.x,p.y-154,17,C.rust,900,'center');}
  if(w.distance>1120){const gx=p.x+(FINISH-w.distance)*PX_PER_M;round(c,gx-8,GROUND-200,20,203,3,'#315c46');round(c,gx+145,GROUND-200,20,203,3,'#315c46');round(c,gx-18,GROUND-213,195,43,7,'#315c46');text(c,'FREEDOM',gx+80,GROUND-184,21,C.cream,900,'center');for(let i=0;i<3;i++)tree(c,gx+240+i*90,GROUND,.9+i*.2,'#47734c');}
  for(const a of w.particles){c.save();c.globalAlpha=Math.min(1,a.life*2);ellipse(c,a.x,a.y,a.size,a.size*.5,a.color,w.time*2);c.restore();}
  for(const a of w.popups){c.save();c.globalAlpha=clamp(a.life*2,0,1);c.shadowColor=C.ink;c.shadowBlur=4;text(c,a.text,a.x,a.y,21,a.color,900,'center');c.restore();}
}
function footer(c,w){
  text(c,'SPACE / ↑  JUMP + FLAP',47,677,12,C.cream,800);text(c,'↓  DUCK',310,677,12,C.cream,800);text(c,'← →  PACE',446,677,12,C.cream,800);text(c,'CLICK / HOLD  FLAP',622,677,12,C.cream,800);
  text(c,'DON’T BE DINNER.',1228,677,14,C.cream,900,'right');
  text(c,'Gather corn. Keep your distance. Make it to the forest.',47,650,15,C.cream,500);
}
function titleScreen(c,w,best,muted){
  const tw={...w,stage:0,distance:15,time:1.3};background(c,tw,1.3);
  // The title is an oversized painted poster, set against the same farm as play.
  round(c,44,32,243,31,5,C.ink);tracked(c,'A THANKSGIVING GETAWAY',57,53,11,C.cream,1.4);
  text(c,'BEST',1175,46,11,C.ink,800,'right');text(c,String(best).padStart(5,'0'),1234,76,24,C.ink,900,'right');
  text(c,'GOBBLE',57,189,117,C.rust,900);text(c,'GOBBLE',53,183,117,C.ink,900);
  text(c,'RUN',58,306,145,C.rust,900);text(c,'RUN',52,299,145,C.ink,900);
  round(c,58,323,405,38,5,C.rust);tracked(c,'THE GREAT THANKSGIVING ESCAPE',71,348,14,C.cream,1.4);
  text(c,'Three stages. One very determined farmer.',60,397,19,C.ink,700);text(c,'You have a dinner invitation to decline.',60,425,19,C.ink,500);
  button(c,'LET’S GOBBLE  →',60,461,265,'primary','start');text(c,'or press ENTER',344,492,13,C.ink,700);
  // Portrait art, obstacles and pickups form a miniature scene.
  ellipse(c,930,583,110,14,'#382e2426');farmer(c,769,GROUND,{time:1,lunge:true,scale:1.26});
  prop(c,{type:'fence',y:GROUND},1080);turkey(c,986,553,{time:1.15,air:true,scale:1.6});knife(c,1187,351,-.35,.9);
  corn(c,1153,473,1.2);corn(c,1209,446,.9);
  round(c,819,190,209,37,8,C.cream);text(c,'NOT THIS YEAR!',923,216,18,C.rust,900,'center');line(c,950,230,967,250,C.cream,5);
  round(c,60,548,424,45,8,'#fff2cce8');for(let i=0;i<3;i++)feather(c,82+i*20,569,.6,C.rust,.4);text(c,'3 FEATHERS.  1,200 m.  ZERO REGRETS.',139,575,12,C.ink,900);
  text(c,'01  FARMYARD',62,637,13,C.cream,800);text(c,'02  CORNFIELD & ROAD',300,637,13,C.cream,800);text(c,'03  KITCHEN GAUNTLET',580,637,13,C.cream,800);
  line(c,62,655,1218,655,'#e8c08c55',1);text(c,'SPACE / ↑  jump + double flap     ↓  duck     ← →  pace     CLICK / HOLD  flap',62,687,13,C.cream,700);
  button(c,muted?'♪ OFF':'♪ ON',1101,658,115,'light','mute');
}
function endScreen(c,w,best,escaped,muted){
  background(c,{...w,stage:escaped?0:w.stage,distance:115},w.time);if(escaped){for(let i=0;i<8;i++)tree(c,790+i*88,GROUND,.9+(i%3)*.18,['#537c51','#3e6b4a','#66864c'][i%3]);}
  c.fillStyle='#203b35d9';c.fillRect(0,0,W,H);
  tracked(c,escaped?'THE DINNER PLAN HAS CHANGED.':'A VERY CLOSE CALL.',61,68,13,C.gold,2.6);
  text(c,escaped?'ESCAPED!':'CAUGHT!',56,174,105,C.cream,900);
  text(c,escaped?'Wild. Free. Definitely not the main course.':'The farmer got you. The forest is still out there.',63,216,21,'#d8dbb5',500);
  round(c,62,255,550,227,14,'#fff2cc');tracked(c,'FINAL SCORE',85,290,12,'#77785a');text(c,String(w.score).padStart(5,'0'),83,353,66,C.ink,900);
  round(c,407,279,179,31,5,C.gold);text(c,w.score>=best?'PERSONAL BEST':'BEST '+best,496,301,11,C.ink,900,'center');
  line(c,86,374,588,374,'#d6c49a',1.5);
  const stats=[['RUN TIME',`${Math.floor(w.time/60)}:${String(Math.floor(w.time%60)).padStart(2,'0')}`],['CORN EATEN',String(w.corn)],['NEAR MISSES',String(w.nearMisses)]];
  stats.forEach(([label,value],i)=>{tracked(c,label,86+i*173,409,10,'#71775b',1);text(c,value,85+i*173,450,30,C.ink,900);});
  button(c,'RUN IT BACK  →',62,510,258,'light','restart');button(c,'TITLE',338,510,152,'primary','title');
  text(c,'ENTER  to try again',65,601,13,'#ccd4b0',700);
  // Escaped turkey on a crate, farmer with net in the distance, visible props.
  prop(c,{type:'crate',y:GROUND},915);turkey(c,913,GROUND-70,{time:w.time,air:true,scale:1.7,celebrate:true});
  farmer(c,1168,GROUND,{time:1.4,scale:.78,lunge:false});prop(c,{type:'oven',y:GROUND,open:true},722,2);knife(c,694,367,1.35);corn(c,1068,514,1.1);
  if(escaped){for(let i=0;i<24;i++){const x=700+(i*73)%540,y=100+(i*83)%400;feather(c,x,y,.35,i%2?C.gold:'#95baa0',i*.6);}}
  round(c,800,601,371,36,8,C.gold);text(c,escaped?'OFFICIALLY OFF THE MENU.':'REVENGE IS BEST SERVED RUNNING.',986,625,14,C.ink,900,'center');
  text(c,'GOBBLE RUN  /  THE GREAT THANKSGIVING ESCAPE',62,679,11,'#bdc7a8',800);button(c,muted?'♪ OFF':'♪ ON',1100,650,113,'light','mute');
}
export function render(c,w,state,best,muted){
  buttons.length=0;c.save();
  if(state==='title'){titleScreen(c,w,best,muted);c.restore();return;}
  if(state==='escaped'||state==='caught'){endScreen(c,w,best,state==='escaped',muted);c.restore();return;}
  background(c,w,w.time);stageHeading(c,w);
  c.save();if(w.shake>0)c.translate(Math.sin(w.time*81)*w.shake*.6,Math.cos(w.time*97)*w.shake*.3);drawActors(c,w);c.restore();
  footer(c,w);hud(c,w,muted);
  if(state==='paused'){
    c.fillStyle='#203b35bb';c.fillRect(0,0,W,H);round(c,398,211,484,285,18,C.cream);
    tracked(c,'TAKE A BREATHER',508,252,12,C.rust,2.5);text(c,'ON THE LAM.',640,309,43,C.ink,900,'center');text(c,'The farmer can wait a minute.',640,346,17,C.ink,500,'center');
    button(c,'KEEP RUNNING  →',451,379,378,'primary','resume');text(c,'P / ESC  to resume',640,468,13,C.ink,700,'center');
  }
  c.restore();
}
