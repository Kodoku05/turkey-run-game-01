import { EFFECTS } from './config.js';
export class Sound {
  constructor(){ this.ctx=null; this.muted=false; this.count=0; this.nextNote=0; this.note=0; this.nextBird=0; this.stage=0; this.effectsPlayed=[]; }
  async start(){
    if (!this.ctx) {
      const AC=globalThis.AudioContext || globalThis.webkitAudioContext;
      if(!AC) return;
      this.ctx=new AC(); this.master=this.ctx.createGain(); this.master.gain.value=this.muted?0:.35; this.master.connect(this.ctx.destination);
      const b=this.ctx.createBuffer(1,this.ctx.sampleRate*2,this.ctx.sampleRate), d=b.getChannelData(0);
      let s=197; for(let i=0;i<d.length;i++){s=(s*1664525+1013904223)>>>0;d[i]=(s/4294967296*2-1);}
      this.noiseBuffer=b; this.ambience();
    }
    if(this.ctx.state==='suspended') await this.ctx.resume();
  }
  toggle(){this.muted=!this.muted;if(this.ctx)this.master.gain.setTargetAtTime(this.muted?0:.35,this.ctx.currentTime,.03);return this.muted;}
  tone(freq,duration=.15,type='sine',vol=.15,delay=0,end=freq){
    if(!this.ctx)return; const t=this.ctx.currentTime+delay, o=this.ctx.createOscillator(), g=this.ctx.createGain();
    o.type=type;o.frequency.setValueAtTime(Math.max(20,freq),t);o.frequency.exponentialRampToValueAtTime(Math.max(20,end),t+duration);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+duration);
    o.connect(g);g.connect(this.master);o.start(t);o.stop(t+duration+.02);this.count++;
  }
  noise(duration=.15,vol=.15,frequency=1800){
    if(!this.ctx)return;const t=this.ctx.currentTime,s=this.ctx.createBufferSource(),f=this.ctx.createBiquadFilter(),g=this.ctx.createGain();
    s.buffer=this.noiseBuffer;f.type='bandpass';f.frequency.value=frequency;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+duration);
    s.connect(f);f.connect(g);g.connect(this.master);s.start(t);s.stop(t+duration);
  }
  ambience(){
    const c=this.ctx,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=this.noiseBuffer;s.loop=true;f.type='lowpass';f.frequency.value=650;g.gain.value=.055;s.connect(f);f.connect(g);g.connect(this.master);s.start();this.wind=g;
    const o=c.createOscillator(),h=c.createGain();o.type='sine';o.frequency.value=90;h.gain.value=0;o.connect(h);h.connect(this.master);o.start();this.hum=h;this.count++;
  }
  tick(stage,playing=true){
    if(!this.ctx || this.ctx.state!=='running')return;
    const t=this.ctx.currentTime;this.stage=stage;
    this.wind.gain.setTargetAtTime(stage===2?.02:.055,t,.4);this.hum.gain.setTargetAtTime(stage===2?.06:0,t,.4);
    if(t>=this.nextNote){
      const melody=[0,4,7,12,7,4,2,5,9,14,9,5,4,7,11,16,12,7,2,5,7,11,7,2];const n=melody[this.note++%melody.length];
      this.tone(220*2**(n/12),.24,'triangle',playing?.085:.055); if(this.note%4===0)this.tone(110*2**(n/12),.3,'sine',.07);this.nextNote=t+.22;
    }
    if(t>=this.nextBird){if(stage<2){this.tone(1800,.12,'sine',.025,0,2400);this.tone(2200,.14,'sine',.02,.17,1600);}else this.noise(.6,.045,3600);this.nextBird=t+3.4;}
  }
  effect(name){
    if(!this.ctx)return;this.effectsPlayed.push(name);
    switch(name){
      case 'jump':this.tone(250,.16,'triangle',.2,0,650);break;
      case 'flap':this.noise(.2,.3,500);this.tone(400,.12,'sine',.13,0,720);break;
      case 'land':this.noise(.1,.18,180);break;
      case 'corn':[660,880,1100].forEach((f,i)=>this.tone(f,.09,'triangle',.15,i*.045));break;
      case 'hit':this.tone(520,.3,'sawtooth',.15,0,130);this.tone(650,.17,'square',.08,.1,210);this.noise(.22,.2,1000);break;
      case 'knife':this.noise(.24,.25,3200);break;
      case 'oven':this.tone(1320,.6,'sine',.2);this.tone(1760,.45,'sine',.1,.08);break;
      case 'grunt':this.tone(130,.22,'sawtooth',.16,0,75);break;
      case 'near':this.tone(900,.2,'sine',.17,0,1900);this.tone(1900,.15,'sine',.12,.18,1300);break;
      case 'win':[523,659,784,1047,784,1047].forEach((f,i)=>this.tone(f,.32,'triangle',.17,i*.14));break;
      case 'caught':[390,330,260,130].forEach((f,i)=>this.tone(f,.32,'sawtooth',.11,i*.18));break;
      case 'click':this.tone(660,.07,'sine',.12,0,880);break;
    }
  }
  async test(){await this.start();EFFECTS.forEach((name,i)=>setTimeout(()=>this.effect(name),i*180));}
  report(){return { audioState:this.ctx?.state??'unavailable', oscillatorsScheduled:this.count, effects:[...new Set(this.effectsPlayed)] };}
}
