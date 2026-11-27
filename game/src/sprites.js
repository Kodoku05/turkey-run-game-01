import { C, GROUND } from './config.js';
export function ellipse(c,x,y,rx,ry,color,rotation=0){c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,rotation,0,Math.PI*2);c.fill();}
export function line(c,x1,y1,x2,y2,color,width=4){c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();}
export function round(c,x,y,w,h,r,color,stroke){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=3;c.stroke();}}
export function feather(c,x,y,s=1,color=C.gold,angle=.5){c.save();c.translate(x,y);c.rotate(angle);ellipse(c,0,0,6*s,16*s,color);line(c,0,11*s,0,-10*s,C.cream,1.5*s);c.restore();}
export function turkey(c,x,y,{time=0,air=false,duck=false,scale=1,face=1,celebrate=false}={}){
  c.save();c.translate(x,y);c.scale(scale*face,scale);if(duck)c.scale(1.15,.63);
  // Fan tail: seven individually shaded feathers, cream tipped.
  for(let i=0;i<7;i++){
    const a=-1.2+i*.32;c.save();c.translate(-29,-51);c.rotate(a);
    ellipse(c,-4,-28,15,43,i%2?C.rust:'#85402e');ellipse(c,-4,-54,13,14,C.gold);ellipse(c,-4,-57,9,7,'#ffe4a0');c.restore();
  }
  const run=Math.sin(time*19), wing=air?Math.sin(time*16)*.25-.8:run*.1;
  line(c,-15,-15,-21+(air?-13:run*12),air?-2:0,'#e9932e',7);line(c,17,-16,24+(air?8:-run*12),air?-4:0,'#e9932e',7);
  line(c,-21+(air?-13:run*12),air?-2:0,-6+(air?-13:run*12),air?-2:0,C.ink,4);line(c,24+(air?8:-run*12),air?-4:0,39+(air?8:-run*12),air?-4:0,C.ink,4);
  ellipse(c,0,-47,47,39,'#9a482c');ellipse(c,12,-51,34,30,'#b96532');
  c.save();c.translate(-2,-50);c.rotate(wing);ellipse(c,-7,0,29,16,'#e29c42',-.2);for(let i=0;i<3;i++)line(c,-21+i*10,-2,-14+i*10,8,'#ba7131',2);c.restore();
  ellipse(c,33,-82,16,30,'#65b5aa',.15);ellipse(c,40,-106,25,24,'#85c7b5');ellipse(c,44,-111,16,16,'#a3d8be');
  c.fillStyle=C.gold;c.beginPath();c.moveTo(58,-111);c.lineTo(81,-101);c.lineTo(58,-95);c.closePath();c.fill();
  ellipse(c,49,-111,8,10,C.cream);ellipse(c,52,-111,4,6,C.ink);ellipse(c,54,-114,1.5,2,'#fff');
  ellipse(c,57,-91,6,14,'#d9513c',-.2);ellipse(c,31,-129,7,9,'#d9513c',-.4);ellipse(c,39,-133,6,9,'#e56a43');ellipse(c,47,-130,5,7,'#d9513c',.3);
  line(c,40,-123,55,-124,C.ink,2.5);if(celebrate){line(c,53,-112,59,-108,C.ink,2);}
  c.restore();
}
export function farmer(c,x,y,{time=0,lunge=false,scale=1}={}){
  c.save();c.translate(x,y);c.scale(scale,scale);c.rotate(lunge?.11:0);
  const run=Math.sin(time*13);
  line(c,-17,-45,-25+run*14,-9,C.ink,17);line(c,12,-44,22-run*14,-8,C.ink,17);
  round(c,-40+run*14,-14,31,14,5,'#3a3028');round(c,7-run*14,-13,32,13,5,'#3a3028');
  round(c,-32,-113,66,72,18,'#f0bf70');round(c,-27,-92,53,57,12,'#416e74');
  line(c,-19,-109,-15,-76,'#416e74',10);line(c,20,-109,14,-76,'#416e74',10);round(c,-8,-77,18,15,3,'#31585e');ellipse(c,-16,-91,3,3,C.gold);ellipse(c,15,-91,3,3,C.gold);
  ellipse(c,-2,-137,25,27,'#e6a16a');ellipse(c,23,-133,10,9,'#e6a16a');ellipse(c,13,-143,3,4,C.ink);line(c,5,-154,17,-151,C.ink,3);
  ellipse(c,10,-121,15,8,'#734b31');ellipse(c,10,-126,9,4,'#f5c88c');
  round(c,-35,-166,73,10,4,'#6c4c30');round(c,-24,-195,48,34,8,'#a27640');round(c,-25,-173,50,7,2,C.rust);
  line(c,-28,-101,-49,-72,'#edb06e',15);line(c,29,-103,56,-129,'#edb06e',15);ellipse(c,57,-132,9,10,'#e6a16a');
  const nx=lunge?113:97,ny=lunge?-166:-209;
  line(c,54,-125,nx,ny,'#624734',7);line(c,nx,ny,nx+27,ny-63,'#624734',5);
  c.save();c.translate(nx+23,ny-64);c.rotate(.3);c.strokeStyle=C.cream;c.lineWidth=5;c.beginPath();c.ellipse(0,0,36,47,0,0,Math.PI*2);c.stroke();
  c.save();c.beginPath();c.ellipse(0,0,33,44,0,0,Math.PI*2);c.clip();c.globalAlpha=.5;for(let i=-55;i<55;i+=12){line(c,-50,i,50,i+35,C.cream,1.4);line(c,-50,i+35,50,i,C.cream,1.4);}c.restore();c.restore();c.restore();
}
export function corn(c,x,y,scale=1){c.save();c.translate(x,y);c.rotate(.3);c.scale(scale,scale);ellipse(c,0,0,12,24,C.gold);for(let i=-1;i<=1;i++)for(let j=-2;j<=2;j++)ellipse(c,i*6,j*7,2,2.4,'#e99a28');ellipse(c,-10,14,6,17,'#66864b',-.5);ellipse(c,9,14,5,16,'#88a14b',.5);c.restore();}
export function knife(c,x,y,angle=0,scale=1){c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale);round(c,-38,-6,29,13,4,C.brown);ellipse(c,-25,0,2,2,C.gold);c.fillStyle='#e5e9d8';c.strokeStyle=C.ink;c.lineWidth=2;c.beginPath();c.moveTo(-9,-8);c.lineTo(45,-8);c.quadraticCurveTo(39,13,-8,11);c.closePath();c.fill();c.stroke();line(c,-3,-3,32,-3,'#fff8dc',2);c.restore();}
export function oven(c,x,y,open=true,time=0){
  round(c,x-48,y-116,96,116,9,C.ink);round(c,x-43,y-110,86,30,5,'#8bb5a4');for(let i=0;i<4;i++)ellipse(c,x-28+i*19,y-96,5,5,C.cream);
  round(c,x-36,y-74,72,62,4,'#e97833');round(c,x-28,y-67,56,48,4,'#703729');
  if(open){for(let i=0;i<4;i++){ellipse(c,x-22+i*14,y-40,5,14+Math.sin(time*7+i)*7,'#ffce54');}c.fillStyle='#71a698';c.beginPath();c.moveTo(x-39,y-13);c.lineTo(x+39,y-13);c.lineTo(x+64,y+3);c.lineTo(x-20,y+3);c.closePath();c.fill();line(c,x-10,y-4,x+45,y-4,C.ink,4);}
  else {round(c,x-37,y-75,74,64,4,'#639184');round(c,x-28,y-60,56,37,3,'#314b43');line(c,x-23,y-67,x+23,y-67,C.cream,4);}
}
export function prop(c,e,x,time=0){
  const y=e.y??GROUND;
  if(e.type==='corn')return corn(c,x,y,1);
  if(e.type==='berry'){ellipse(c,x-6,y,9,10,'#b83f46');ellipse(c,x+7,y-3,9,10,'#d1574d');ellipse(c,x,y-11,8,9,'#dd6b57');line(c,x,y-20,x+10,y-27,'#547449',3);return;}
  if(e.type==='chili'){c.save();c.translate(x,y);c.rotate(-.3);c.fillStyle='#df4d36';c.beginPath();c.moveTo(0,-20);c.bezierCurveTo(32,-14,20,19,-14,24);c.bezierCurveTo(1,10,4,2,-4,-12);c.fill();line(c,0,-17,5,-29,'#527c49',5);c.restore();return;}
  if(e.type==='feather')return feather(c,x,y,1.5,C.gold,-.4);
  if(e.type==='knife'||e.type==='fallknife')return knife(c,x,y,e.type==='fallknife'?1.4:Math.sin(time*3)*.1);
  if(e.type==='oven')return oven(c,x,y,e.open??true,time);
  if(e.type==='mud'){ellipse(c,x,y+4,66,12,'#654a32');ellipse(c,x+13,y,37,5,'#987340');ellipse(c,x-24,y+4,14,2,'#bc9658');return;}
  if(e.type==='fence'){
    for(let i=-1;i<=1;i++){round(c,x+i*33-7,y-87,14,89,3,'#f1d294');c.fillStyle='#f1d294';c.beginPath();c.moveTo(x+i*33-7,y-87);c.lineTo(x+i*33,y-99);c.lineTo(x+i*33+7,y-87);c.fill();}
    round(c,x-54,y-69,108,12,2,'#dfb67a');round(c,x-54,y-31,108,12,2,'#dfb67a');return;
  }
  if(e.type==='hay'){round(c,x-38,y-65,76,65,12,'#e8b64a');for(let i=0;i<7;i++)line(c,x-32+i*10,y-57,x-29+i*10,y-8,'#c79534',2);line(c,x-39,y-45,x+39,y-45,C.brown,4);line(c,x-39,y-18,x+39,y-18,C.brown,4);return;}
  if(e.type==='crate'){round(c,x-35,y-71,70,71,4,'#bd7c44',C.brown);line(c,x-29,y-65,x+29,y-6,'#e7b270',8);line(c,x+29,y-65,x-29,y-6,'#e7b270',8);return;}
  if(e.type==='stalk'){line(c,x,y,x+3,y-94,'#747d38',5);for(let i=0;i<4;i++){ellipse(c,x+(i%2?13:-13),y-20-i*17,21,6,'#869044',i%2?-.7:.7);}corn(c,x+4,y-58,.7);return;}
  if(e.type==='pot'){round(c,x-35,y-60,70,59,12,'#b2bfa8',C.ink);line(c,x-45,y-49,x-32,y-49,C.ink,7);line(c,x+32,y-49,x+45,y-49,C.ink,7);ellipse(c,x,y-60,39,8,'#dce0bb');ellipse(c,x,y-68,7,5,C.ink);}
}
