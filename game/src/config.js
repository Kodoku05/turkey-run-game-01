export const W = 1280, H = 720, GROUND = 578, PX_PER_M = 12, FINISH = 1200;
export const C = { ink:'#253b35', cream:'#fff2cc', paper:'#f7e8bd', gold:'#ffc851', orange:'#e88935', rust:'#ad492f', teal:'#458e83', darkTeal:'#285a53', red:'#d7543e', brown:'#643d2a' };
export const STAGES = [
  { name:'FARMYARD', subtitle:'OUT OF THE COOP. INTO TROUBLE.', start:0, end:400, sky:'#f4bf73', ground:'#a6663c', accent:'#eab655', hazards:['fence','hay','mud'] },
  { name:'CORNFIELD & ROAD', subtitle:'KEEP YOUR HEAD. AND YOUR FEATHERS.', start:400, end:800, sky:'#e9ba74', ground:'#8b7251', accent:'#d9ab39', hazards:['crate','stalk','knife','mud'] },
  { name:'KITCHEN GAUNTLET', subtitle:'IF YOU CAN’T STAND THE HEAT… RUN.', start:800, end:1200, sky:'#93b4a3', ground:'#49665b', accent:'#73b6a5', hazards:['oven','fallknife','pot'] },
];
export const EFFECTS = ['jump','flap','land','corn','hit','knife','oven','grunt','near','win','caught','click'];
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const stageAt = m => STAGES[Math.min(2, Math.floor(Math.max(0, m) / 400))];
