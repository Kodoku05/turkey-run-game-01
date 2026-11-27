import { createWorld, popup } from './world.js';
import { GROUND } from './config.js';
export function makeShot(name,seed){
  const w=createWorld(seed);w.entities=[];w.time=18.7;w.score=2375;w.corn=23;w.nearMisses=4;w.gap=29;w.distance=153;w.farmerX=181;w.player.y=GROUND-113;w.player.vy=-70;w.player.jumps=2;w.lungeWarn=.7;
  const add=(type,x,y=GROUND,more={})=>w.entities.push({type,m:w.distance+(x-w.player.x)/12,y,phase:0,done:false,...more});
  add('fence',423);add('hay',1074);add('mud',830);add('knife',616,388);add('corn',645,477);add('corn',711,448);add('corn',777,477);add('berry',938,513);
  if(name==='kitchen'){
    w.stage=2;w.distance=973;w.score=6410;w.gap=37;w.lungeWarn=0;w.farmerX=171;w.time=47.6;w.player.y=GROUND-106;w.entities=[];
    add('oven',552,GROUND,{open:true});add('pot',1054);add('fallknife',775,338);add('fallknife',944,413);add('corn',722,460);add('corn',843,498);add('chili',1164,494);
    popup(w,'TOO HOT TO HANDLE!',635,304);w.popups[0].life=1.4;
  }
  if(name==='escaped'){w.stage=2;w.distance=1200;w.score=9840;w.corn=64;w.nearMisses=12;w.time=69.4;w.ended='escaped';}
  return {world:w,state:name==='title'?'title':name==='escaped'?'escaped':'playing'};
}
