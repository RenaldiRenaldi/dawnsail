import {worlds,dawnX,announce} from './world.js';
import {chartDawn} from './chart.js';
export function updateSail(s,input,dt){
  if(s.mode!=='action')return;
  const w=worlds[s.world];s.time+=dt;s.phase+=dt*w.speed*.22*(1+s.loop*.2);s.noticeTime=Math.max(0,s.noticeTime-dt);s.scan=Math.max(0,s.scan-dt);s.hazardClock+=dt;
  let ax=input.x,ay=input.y;if(input.target){ax=Math.max(-1,Math.min(1,(input.target.x-s.x)/50));ay=Math.max(-1,Math.min(1,(input.target.y-s.y)/50));}
  const trim=input.trim,steering=130*(1+s.tiers[5]*.25)*(trim?1.4:1);if(s.light>0){s.vx+=ax*steering*dt;s.vy+=ay*steering*dt;s.light-=dt*(Math.abs(ax)+Math.abs(ay))*.9*(1-s.tiers[1]*.2);}
  s.vx*=Math.exp(-dt*(trim?3.8:1.6));s.vy*=Math.exp(-dt*(trim?3.8:1.6));s.x=Math.max(216,Math.min(816,s.x+s.vx*dt));s.y=Math.max(235,Math.min(665,s.y+s.vy*dt));
  const offset=s.x-dawnX(s),inBand=Math.abs(offset)<w.band/2;
  if(offset<w.band/2)s.light=Math.min(100,s.light+dt*(inBand?7:3)*(1+s.tiers[0]*.35));else{s.light=Math.max(0,s.light-dt*3);s.hull=Math.max(0,s.hull-dt*9*(1-s.tiers[4]*.22));s.streak=1;}
  if(inBand){chartDawn(s,dt*(trim?2.1:1.6)*(1+Math.abs(s.vy)/90));const shardSlot=Math.floor(s.time/2.5);const nearShard=Array.from({length:9},(_,i)=>299+i*39).some(y=>Math.abs(s.y-y)<14+s.tiers[3]*14);if(nearShard&&!s.collected.includes(shardSlot)){s.collected.push(shardSlot);s.shards+=w.name==='ORIEL'?32:16;announce(s,'Dawn shard caught · condensed sunlight');}}
  const hazardPhase=s.hazardClock%12;
  if(hazardPhase<8)s.flareHit=false;
  if(s.world>0&&hazardPhase>10&&!s.flareHit){s.flareHit=true;let hit=false;if(w.hazard.toLowerCase().includes('flare')&&offset<w.band/2+8)hit=true;if(w.hazard==='Night-storm'&&offset>10)hit=true;if(w.hazard==='Meteor rain'&&Math.abs(s.y-425)<65)hit=true;if(hit){s.hull=Math.max(0,s.hull-22*(1-s.tiers[2]*.28));announce(s,'Hazard impact · adjust your route for the next warning');}}
  if(s.hull<=0){s.mode='lose';s.hull=0;}
}
