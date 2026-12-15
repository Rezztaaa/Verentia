(function(root){'use strict';
const mass=typeof module==='object'&&module.exports?require('./masas.js'):root.AxiomeraMass;
function solve(z,n){const b=mass.solve(z,n).binding;const diff=(p,q)=>p<1||q<0?null:b-mass.solve(p,q).binding;return {sn:diff(z,n-1),sp:diff(z-1,n),s2n:diff(z,n-2),s2p:diff(z-2,n)};}
function classify(z,n){const s=solve(z,n);return s.sn===null||s.sp===null?'undefined':s.sn<=0&&s.sp<=0?'both':s.sn<=0?'neutron':s.sp<=0?'proton':'positive';}
const api={solve,classify};if(typeof module==='object'&&module.exports)module.exports=api;else root.AxiomeraSeparation=api;
})(globalThis);
