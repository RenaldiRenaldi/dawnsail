import {createSurvey,travel,announce} from './world.js';
import {campaignShot} from './shots.js';
import {render} from './render.js';
import {updateSail} from './sail.js';
import {scanNearestSite} from './log.js';
import {bindInput} from './input.js';
import {buyUpgrade,draftChoices} from './chart.js';
import {wakeSound,chime} from './sound.js';
const canvas=document.querySelector('canvas');
const ctx=canvas.getContext('2d');
const shot=new URLSearchParams(location.search).get('shot');
let survey=shot?campaignShot(shot):createSurvey();
function command(key){
  if(key==='r'){survey=createSurvey();input.target=null;return;}
  if(key==='m'){survey.mode=survey.mode==='map'?'action':'map';return;}
  if(key==='p'||key==='escape'){survey.mode=survey.mode==='pause'?'action':'pause';return;}
  if(key==='v')survey.muted=!survey.muted;
  if(key==='e'&&survey.mode==='action')scanNearestSite(survey);
  if(survey.mode==='draft'&&['1','2','3'].includes(key))buyUpgrade(survey,draftChoices(survey)[Number(key)-1]);
  else if(survey.mode==='map'&&/^[1-7]$/.test(key)){travel(survey,Number(key)-1);input.target=null;}
  else if(key==='enter'&&survey.mode==='draft')survey.mode='map';
  else if(key==='enter'&&survey.mode==='win'){survey.loop++;survey.progress=Array(7).fill(0);travel(survey,0);announce(survey,`Endless voyage ${survey.loop}. The dawn moves faster.`);}
}
function click(p){if(survey.mode==='map'){for(let i=0;i<7;i++){const x=105+(i%4)*218,y=i<4?340:573;if(Math.hypot(p.x-x,p.y-y)<85){travel(survey,i);return true;}}return true;}if(survey.mode==='draft'){const i=Math.floor((p.x-45)/400);if(p.y>225&&p.y<430&&i>=0&&i<3)buyUpgrade(survey,draftChoices(survey)[i]);else if(p.y>690)survey.mode='map';return true;}if(survey.mode==='win'){command('enter');return true;}if(survey.mode==='lose'){command('r');return true;}return false;}
const input=bindInput(canvas,command,click,wakeSound);
let last=performance.now(),previousFound=survey.found.length,previousMode=survey.mode;
window.dawnsail={get state(){return survey;},input,command,step(dt,paint=true){updateSail(survey,input,dt);if(paint)render(ctx,survey);}};
function frame(now){const dt=Math.min(.04,(now-last)/1000);last=now;if(!shot)updateSail(survey,input,dt);if(previousFound!==survey.found.length){chime('find',survey.muted);previousFound=survey.found.length;}if(previousMode!==survey.mode){if(['win','lose','draft'].includes(survey.mode))chime(survey.mode,survey.muted);previousMode=survey.mode;}render(ctx,survey);requestAnimationFrame(frame);}
requestAnimationFrame(frame);
