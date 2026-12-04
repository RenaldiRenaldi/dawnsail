import {payout,announce} from './world.js';
import {discoverSite} from './log.js';
export const upgrades=[
  {name:'Bigger Sail',detail:'Drink more sunlight. Charge +35% per tier.',price:120},
  {name:'Deep Cells',detail:'Efficient storage. Sail use −20% per tier.',price:140},
  {name:'Flare Shield',detail:'Weather the day. Flare damage −28% per tier.',price:180},
  {name:'Echo Scanner',detail:'Wider shard capture. Range +14 per tier.',price:100},
  {name:'Hull Plating',detail:'Survive the night. Dark drain −22% per tier.',price:150},
  {name:'Stabiliser',detail:'Tame the drift. Steering +25% per tier.',price:130}
];
export function draftChoices(s){return s.world%2===0?[0,1,2]:[3,4,5];}
export function buyUpgrade(s,index){const u=upgrades[index],price=u.price*(s.tiers[index]+1);if(s.tiers[index]>=3){announce(s,'Already at tier III. Choose another or sail onward.');return false;}if(s.shards<price){announce(s,'Not enough dawn shards. You may sail onward.');return false;}s.shards-=price;s.tiers[index]++;s.mode='map';announce(s,`${u.name} fitted. Pick your next world.`);return true;}
export function chartDawn(s,amount){if(s.progress[s.world]>=100)return;const actual=Math.min(amount,100-s.progress[s.world]);s.progress[s.world]+=actual;s.km+=actual*12.4;const segment=Math.floor(s.progress[s.world]/10);if(segment>s.segment){s.score+=payout(s);s.history.push({light:Math.round(s.light),km:Math.floor(s.km),streak:s.streak});s.km=0;s.segment=segment;s.streak=Math.min(9,s.streak+1);s.best=Math.max(s.best,s.streak);s.shards+=25;}
  [28,61,95].forEach((p,i)=>{if(s.progress[s.world]>=p)discoverSite(s,i);});
  if(s.progress[s.world]>=100){s.shards+=180;s.segment=0;s.mode=s.progress.every(p=>p>=100)?'win':'draft';announce(s,'Dawn line charted. Choose an upgrade for the next crossing.');}
}
