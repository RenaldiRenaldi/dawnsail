import {writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';

const target=await (await fetch('http://127.0.0.1:9222/json/new?about:blank',{method:'PUT'})).json();
const socket=new WebSocket(target.webSocketDebuggerUrl);
await new Promise(resolve=>socket.addEventListener('open',resolve,{once:true}));
let next=0;const pending=new Map(),errors=[],external=[];
socket.addEventListener('message',event=>{const m=JSON.parse(event.data);if(m.id){const p=pending.get(m.id);pending.delete(m.id);if(m.error)p.reject(new Error(JSON.stringify(m.error)));else p.resolve(m.result);}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails);if(m.method==='Network.requestWillBeSent'&&!m.params.request.url.startsWith('http://127.0.0.1:8080/')&&!m.params.request.url.startsWith('data:'))external.push(m.params.request.url);});
function send(method,params={}){return new Promise((resolve,reject)=>{const id=++next;pending.set(id,{resolve,reject});socket.send(JSON.stringify({id,method,params}));});}
async function evaluate(expression){const r=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw new Error(JSON.stringify(r.exceptionDetails));return r.result.value;}
await send('Runtime.enable');await send('Network.enable');await send('Page.enable');
async function open(path,width=1280,height=800){await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});await send('Page.navigate',{url:`http://127.0.0.1:8080/${path}`});await evaluate('new Promise(resolve=>{function ready(){if(window.dawnsail?.state)requestAnimationFrame(()=>requestAnimationFrame(resolve));else requestAnimationFrame(ready);}ready();})');}
async function key(key,type='keyDown'){await send('Input.dispatchKeyEvent',{type,key,code:key===' '?'Space':key.length===1?'Key'+key.toUpperCase():key,windowsVirtualKeyCode:key===' '?32:key.length===1?key.toUpperCase().charCodeAt(0):0});}
if(process.argv.includes('--capture')){
  for(const [name,state] of [['01-cover','cover'],['02-system','system'],['03-draft','draft'],['04-fardawn','fardawn']]){
    await open(`?shot=${state}`);const shot=await send('Page.captureScreenshot',{format:'jpeg',quality:90,fromSurface:true});writeFileSync(`screenshots/${name}.jpg`,Buffer.from(shot.data,'base64'));
    for(const width of [1024,512]){await open(`?shot=${state}`,width,width*5/8);const small=await send('Page.captureScreenshot',{format:'png',fromSurface:true});writeFileSync(`/tmp/dawnsail-${state}-${width}.png`,Buffer.from(small.data,'base64'));}
  }
  console.log('Captured four original 1280×800 JPEG browser renders and eight separate inspection renders.');
}
await open('');
const before=await evaluate('({...dawnsail.state})');assert.equal(before.world,0);assert.equal(before.mode,'action');
await key('d');const steer=await evaluate('dawnsail.step(.5);({vx:dawnsail.state.vx,x:dawnsail.state.x})');await key('d','keyUp');assert(steer.vx>0);
const charge=await evaluate('dawnsail.state.light=50;dawnsail.state.x=640;dawnsail.state.vx=0;dawnsail.step(.2);dawnsail.state.light');assert(charge>50);
const dark=await evaluate('dawnsail.state.x=800;dawnsail.step(.5);dawnsail.state.hull');assert(dark<100);
const scan=await evaluate('dawnsail.command("e");({found:dawnsail.state.found.length,shards:dawnsail.state.shards,scan:dawnsail.state.scan})');assert.equal(scan.found,1);assert(scan.scan>0);
const shard=await evaluate('dawnsail.state.x=640;dawnsail.state.y=300;dawnsail.state.time=0;dawnsail.state.collected=[];dawnsail.step(.05);dawnsail.state.shards');assert(shard>scan.shards);
await key('m');assert.equal(await evaluate('dawnsail.state.mode'),'map');await key('m','keyUp');await key('m');await key('m','keyUp');
const safety=await evaluate(`(async()=>{const {createSurvey,travel,dawnX}=await import('./src/world.js');const {updateSail}=await import('./src/sail.js');const s=createSurvey(),input={x:0,y:0,trim:false,target:null};const locked=travel(s,6);s.world=5;s.x=dawnX(s)-30;s.hazardClock=9.99;updateSail(s,input,.05);const hit=s.hull;s.hull=100;s.x=dawnX(s)+45;s.hazardClock=9.99;s.flareHit=false;updateSail(s,input,.05);const evaded=s.hull;s.light=0;s.x=800;s.vx=0;input.x=1;updateSail(s,input,.1);return {locked,hit,evaded,emptyCellVx:s.vx};})()`);
assert.equal(safety.locked,false);assert(safety.hit<100);assert(safety.evaded>99&&safety.evaded<100);assert.equal(safety.emptyCellVx,0);
const voyage=await evaluate(`(async()=>{
  const {dawnX,worlds}=await import('./src/world.js');dawnsail.command('r');const s=dawnsail.state;dawnsail.input.trim=true;
  let bought=0;for(let world=0;world<7;world++){
    if(world>0){dawnsail.command('m');dawnsail.command(String(world+1));}
    for(let i=0;i<1500&&s.mode==='action';i++){const evade=worlds[world].hazard.toLowerCase().includes('flare')&&s.hazardClock%12>9.9&&s.hazardClock%12<10.3;s.x=dawnX(s)+(evade?worlds[world].band/2+16:0);s.y=300;s.vx=0;s.vy=0;dawnsail.step(.05,false);}
    if(s.mode==='draft'){const old=s.tiers.reduce((a,b)=>a+b,0);dawnsail.command('1');if(s.tiers.reduce((a,b)=>a+b,0)>old)bought++;if(s.mode==='draft')dawnsail.command('enter');dawnsail.command('m');}
  }
  return {mode:s.mode,worlds:s.progress.filter(p=>p===100).length,found:s.found.length,score:s.score,bought,shards:s.shards};
})()`);
assert.equal(voyage.mode,'win');assert.equal(voyage.worlds,7);assert.equal(voyage.found,21);assert(voyage.bought>0);
await key('Enter');await key('Enter','keyUp');assert.equal(await evaluate('dawnsail.state.loop'),1);
await key('r');await key('r','keyUp');const lose=await evaluate('dawnsail.state.x=810;dawnsail.state.hull=1;dawnsail.step(.3);({mode:dawnsail.state.mode,hull:dawnsail.state.hull})');assert.equal(lose.mode,'lose');assert.equal(lose.hull,0);
await key('r');await key('r','keyUp');assert.equal(await evaluate('dawnsail.state.mode'),'action');assert.equal(await evaluate('dawnsail.state.hull'),100);
assert.equal(errors.length,0);assert.equal(external.length,0);
console.log(JSON.stringify({result:'PASS',steering:steer,charge,darkHull:dark,scan,shard,safety,voyage,lose,restart:'action / hull 100',consoleErrors:errors.length,externalRequests:external.length},null,2));
await send('Page.close');socket.close();
