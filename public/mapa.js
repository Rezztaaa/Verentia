(function(root){'use strict';const mass=typeof module==='object'&&module.exports?require('./masas.js'):root.AxiomeraMass;
function ridge(){const result=[];for(let a=1;a<=298;a++){let best=null;for(let z=Math.max(1,a-180);z<=Math.min(118,a);z++){const n=a-z,b=mass.solve(z,n).binding; // atomic mass approximation, electrons binding neglected
const m=0.78233*n-b;if(!best||m<best.m)best={a,z,n,m};}result.push(best);}return result;}
function cells(){const out=[];for(let z=1;z<=118;z++)for(let n=0;n<=180;n++)out.push({z,n,b:mass.solve(z,n).perNucleon});return out;}
const api={ridge,cells};if(typeof module==='object'&&module.exports)module.exports=api;else root.AxiomeraMap=api;})(globalThis);
