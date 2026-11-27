import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { createWorld, updateWorld } from '../game/src/world.js';
import { seeded } from '../game/src/random.js';
import { makeShot } from '../game/src/shots.js';
import { GROUND, EFFECTS, STAGES } from '../game/src/config.js';
const sound={events:[],effect(name){this.events.push(name);}};
const controls={jump:false,duck:false,pace:0,flap:false,pointerY:null};
let passed=0;
function test(name,run){run();passed++;console.log('PASS '+name);}
function step(w,n=1,keys={}){for(let i=0;i<n;i++)updateWorld(w,1/60,{...controls,...keys},sound);}
test('seeded generator and entity layouts are reproducible',()=>{const a=seeded(7),b=seeded(7);for(let i=0;i<100;i++)assert.equal(a(),b());assert.deepEqual(createWorld(7).entities,createWorld(7).entities);});
test('three stages cover exactly 1200 m',()=>{assert.deepEqual(STAGES.map(s=>[s.start,s.end]),[[0,400],[400,800],[800,1200]]);});
test('jump, double flap, gravity, landing and duck',()=>{const w=createWorld();w.entities=[];step(w,1,{jump:true});assert.equal(w.player.jumps,1);assert(w.player.y<GROUND);step(w,10);step(w,1,{jump:true});assert.equal(w.player.jumps,2);const v=w.player.vy;step(w,1,{jump:true});assert(w.player.vy>v);step(w,100);assert.equal(w.player.y,GROUND);assert.equal(w.player.jumps,0);step(w,1,{duck:true});assert(w.player.duck);});
test('corn increases score, gap and corn counter',()=>{const w=createWorld();w.gap=40;w.entities=[{type:'corn',m:0,y:GROUND-50}];step(w);assert.equal(w.corn,1);assert(w.gap>48);assert.equal(w.score,25);});
test('cranberry, chili and golden feather pickups',()=>{for(const type of ['berry','chili','feather']){const w=createWorld();w.entities=[{type,m:0,y:GROUND-50}];step(w);assert(w.bonus>0);if(type==='chili')assert(w.boost>3);if(type==='feather')assert.equal(w.lives,4);}});
test('fence collision shrinks farmer gap',()=>{const w=createWorld();w.entities=[{type:'fence',m:0,y:GROUND}];step(w);assert(w.gap<50);assert(w.invincible>0);});
test('mud slows progress and closes gap',()=>{const a=createWorld(),b=createWorld();a.entities=[{type:'mud',m:0,y:GROUND}];b.entities=[];step(a,15);step(b,15);assert(a.distance<b.distance);assert(a.gap<b.gap);});
test('zero gap costs a feather; losing all feathers ends run',()=>{const w=createWorld();w.entities=[];for(let i=0;i<3;i++){w.gap=0;step(w);}assert.equal(w.lives,0);assert.equal(w.ended,'caught');});
test('duck evades net and awards near-miss bonus',()=>{const w=createWorld();w.entities=[];w.lunge=.31;step(w,3,{duck:true});assert.equal(w.nearMisses,1);assert.equal(w.bonus,50);});
test('near knife awards exactly one close-call bonus',()=>{const w=createWorld();w.player.duck=true;w.entities=[{type:'knife',m:0,y:GROUND-98}];step(w,30,{duck:true});assert.equal(w.nearMisses,1);assert.equal(w.bonus,50);});
test('all three stages and forest finish are reachable',()=>{const w=createWorld();w.entities=[];step(w,1400,{pace:1,duck:true});assert.equal(w.stage,1);step(w,1200,{pace:1,duck:true});assert.equal(w.stage,2);step(w,1200,{pace:1,duck:true});assert.equal(w.ended,'escaped');assert.equal(w.distance,1200);assert(w.score>=1700);});
test('all four screenshot scenes and all 12 sounds are defined',()=>{for(const name of ['cover','title','kitchen','escaped']){const s=makeShot(name,7);assert(s.world.entities);assert(s.state);}assert.equal(makeShot('kitchen',7).world.stage,2);assert.equal(makeShot('escaped',7).state,'escaped');assert.equal(EFFECTS.length,12);});
test('game contains no network URLs; source stays under 160 KiB',()=>{let bytes=0;function walk(dir){for(const f of readdirSync(dir)){const p=join(dir,f);if(statSync(p).isDirectory())walk(p);else{const s=readFileSync(p);bytes+=s.length;assert(!/https?:\/\//.test(s.toString()),p);}}}walk(new URL('../game/',import.meta.url).pathname);assert(bytes<163840);console.log('Game source: '+bytes+' bytes');});
console.log(`${passed} tests passed.`);
