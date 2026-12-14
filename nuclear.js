(function(root){'use strict';
function rng(seed){let s=seed>>>0;return ()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return (s+.5)/4294967296;};}
function sample(n,h,seed){const r=rng(seed);return Array.from({length:n},()=>-h*Math.log(r())/Math.LN2).sort((a,b)=>a-b);}
function remaining(times,t){let lo=0,hi=times.length;while(lo<hi){const m=(lo+hi)>>>1;if(times[m]<=t)lo=m+1;else hi=m;}return times.length-lo;}
function stats(n,h,t){const p=Math.exp(-Math.LN2*t/h);return {mean:n*p,sd:Math.sqrt(n*p*(1-p))};}
const api={sample,remaining,stats};if(typeof module==='object'&&module.exports)module.exports=api;else root.AxiomeraNuclear=api;
})(globalThis);
