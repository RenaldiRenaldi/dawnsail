import {worlds,announce} from './world.js';
export const discoveryNotes=[
  'A beacon still keeps time with dawn.','Roots drink the glacier’s meltwater.','The road ends in a liquid sea.',
  'Basalt reflects a second sunrise.','Its shutters predict the next flare.','Seeds sleep beneath the warm ash.',
  'Crystals sing as the ice retreats.','The shelf shelters a quiet passage.','The mountain is open to the sky.',
  'Spores bloom only at first light.','Fallen iron feeds a living garden.','The post hears a distant heartbeat.',
  'Water runs beneath a roof of ice.','A gate marks the last warm crossing.','The signal is a map, not a voice.',
  'Dunes carry the prints of sails.','A storm circles an empty cradle.','Someone left the array listening.',
  'A tiny leaf turns toward the dawn.','The last beacon answers your hail.','A name, a sail, and a place for life.'
];
export function discoverSite(s,site){const id=s.world*3+site;if(s.found.includes(id))return false;s.found.push(id);s.shards+=60;announce(s,`Discovered ${worlds[s.world].sites[site]} · +60 shards`);if(site===0)s.hull=Math.min(100,s.hull+12);if(site===1)s.light=Math.min(100,s.light+15);return true;}
export function nearestSite(s){return [0,1,2].reduce((best,i)=>Math.abs(s.y-(280+i*170))<Math.abs(s.y-(280+best*170))?i:best,0);}
export function scanNearestSite(s){s.scan=2.2;const site=nearestSite(s);const fresh=discoverSite(s,site);if(!fresh)announce(s,`${worlds[s.world].sites[site]}: ${discoveryNotes[s.world*3+site]}`);return fresh;}
