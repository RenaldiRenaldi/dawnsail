export function bindInput(canvas,onCommand,onClick,onSound){
  const held=new Set(),input={x:0,y:0,trim:false,target:null};
  function sync(){input.x=Number(held.has('d')||held.has('ArrowRight'))-Number(held.has('a')||held.has('ArrowLeft'));input.y=Number(held.has('s')||held.has('ArrowDown'))-Number(held.has('w')||held.has('ArrowUp'));input.trim=held.has(' ');}
  addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();onSound();held.add(e.key);sync();if(!e.repeat)onCommand(e.key.toLowerCase());if(input.x||input.y)input.target=null;});
  addEventListener('keyup',e=>{held.delete(e.key);sync();});addEventListener('blur',()=>{held.clear();sync();});
  canvas.addEventListener('pointerdown',e=>{onSound();const r=canvas.getBoundingClientRect();const p={x:(e.clientX-r.left)*1280/r.width,y:(e.clientY-r.top)*800/r.height};if(!onClick(p))input.target=p;else input.target=null;canvas.focus();});
  return input;
}
