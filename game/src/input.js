export function createInput(canvas, gesture) {
  const down = new Set(), pressed = new Set();
  const mouse = { x:640, y:360, held:false, active:false, clicked:false };
  const position = e => { const r = canvas.getBoundingClientRect(); mouse.x = (e.clientX-r.left)*1280/r.width; mouse.y = (e.clientY-r.top)*720/r.height; };
  addEventListener('keydown', e => {
    if (['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Escape'].includes(e.code)) e.preventDefault();
    if (!down.has(e.code)) pressed.add(e.code); down.add(e.code); gesture();
  });
  addEventListener('keyup', e => down.delete(e.code));
  canvas.addEventListener('pointermove', e => { position(e); mouse.active = true; });
  canvas.addEventListener('pointerdown', e => { position(e); mouse.held=true; mouse.clicked=true; mouse.active=true; gesture(); canvas.focus(); });
  addEventListener('pointerup', () => mouse.held=false);
  addEventListener('blur', () => { down.clear(); mouse.held=false; });
  return {
    mouse,
    has:(...codes)=>codes.some(c=>down.has(c)),
    hit:(...codes)=>codes.some(c=>pressed.has(c)),
    frame(){ pressed.clear(); mouse.clicked=false; },
    controls(){ return { jump:this.hit('Space','KeyW','ArrowUp'), duck:this.has('KeyS','ArrowDown'), pace:(this.has('KeyD','ArrowRight')?1:0)-(this.has('KeyA','ArrowLeft')?1:0), flap:mouse.held, pointerY:mouse.active?mouse.y:null }; },
  };
}
