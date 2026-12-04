export const worlds = [
  {name:'VESPER',color:'#b3a172',land:'#6f907e',speed:0.6,band:57,hazard:'Calm winds',sites:['Nomad Beacon','Frost Lily Field','Drowned Road']},
  {name:'EMBER',color:'#bc7152',land:'#724c48',speed:0.9,band:51,hazard:'Solar flare',sites:['Glass Lake','Flare Observatory','Ash Desert']},
  {name:'KESTREL',color:'#948dba',land:'#69617f',speed:0.8,band:49,hazard:'Night-storm',sites:['Crystal Choir','Storm Shelf','Hollow Mountain']},
  {name:'ORIEL',color:'#65a79a',land:'#3d766d',speed:1,band:49,hazard:'Meteor rain',sites:['Spore Canopy','Meteor Garden','The Listening Post']},
  {name:'FARROW',color:'#b4d0cc',land:'#6b929e',speed:1.1,band:36,hazard:'Narrow dawn',sites:['Ice River','Long Night Gate','Frozen Signal']},
  {name:'SOLENNE',color:'#b76e59',land:'#693f47',speed:1.3,band:42,hazard:'Flare storm',sites:['Ash Dunes','The Red Eye','Silent Array']},
  {name:'FAR DAWN',color:'#dbc895',land:'#76958b',speed:1.55,band:30,hazard:'Final flare storm',sites:['The First Light','The Last Beacon',"The Surveyor’s Grave"]}
];
export function createSurvey() {
  return {mode:'action',world:0,progress:Array(7).fill(0),light:74,hull:100,shards:0,score:0,streak:1,best:1,km:0,time:0,x:637,y:432,vx:0,vy:0,phase:0,found:[],tiers:Array(6).fill(0),notice:'Follow the gold. Your sail drinks sunlight.',noticeTime:7,scan:0,segment:0,loop:0,muted:false,collected:[],hazardClock:0,flareHit:false,history:[]};
}
export function dawnX(s,y=s.y) {return 632+Math.sin(s.phase)*66+Math.sin((y-220)/300)*12;}
export function payout(s) {return Math.round(s.light)*Math.floor(s.km)*s.streak;}
export function announce(s,message){s.notice=message;s.noticeTime=5;}
export function travel(s,index){
  if(index===6&&s.progress.slice(0,6).some(p=>p<100)){announce(s,'Far Dawn opens when six worlds are charted.');return false;}
  if(index<0||index>6)return false;
  s.world=index;s.mode='action';s.phase=0;s.x=637;s.y=432;s.vx=0;s.vy=0;s.hull=Math.min(100,s.hull+20);s.collected=[];s.hazardClock=0;s.segment=Math.floor(s.progress[index]/10);s.km=0;
  announce(s,`${worlds[index].name}: ${worlds[index].hazard}. Ride the habitable edge.`);return true;
}
