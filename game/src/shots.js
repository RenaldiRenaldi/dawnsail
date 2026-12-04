import {createSurvey} from './world.js';
export function campaignShot(name) {
  const s=createSurvey();s.hazardClock=10.8;
  Object.assign(s,{world:5,light:82,hull:100,shards:1240,score:1284750,streak:5,best:9,km:124,time:1094,x:638,y:423,phase:0,progress:[100,100,100,100,100,94,0],found:Array.from({length:17},(_,i)=>i),tiers:[2,1,1,1,1,0],notice:'SILENT ARRAY  /  a signal beneath the ash',noticeTime:8});
  if(name==='system'){s.mode='map';s.notice='Far Dawn requires six charted worlds.';}
  if(name==='draft'){s.mode='draft';s.progress[5]=0;s.world=4;s.found=Array.from({length:15},(_,i)=>i);s.score=1012500;s.shards=980;s.time=1018;s.notice='Farrow claimed. Fit your sail for Solenne.';}
  if(name==='fardawn'){Object.assign(s,{mode:'win',world:6,score:2847100,shards:1680,time:1462,found:Array.from({length:21},(_,i)=>i),progress:Array(7).fill(100)});}
  return s;
}
