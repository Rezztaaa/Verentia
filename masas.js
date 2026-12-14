(function(root){'use strict';
const coefficients=Object.freeze({volume:15.75,surface:17.8,coulomb:0.711,asymmetry:23.7,pairing:11.18});
function solve(z,n){if(!Number.isInteger(z)||!Number.isInteger(n)||z<1||z>118||n<0||n>180)throw new RangeError('Z o N fuera del intervalo');const a=z+n,c=coefficients;const terms=[c.volume*a,-c.surface*a**(2/3),-c.coulomb*z*(z-1)/Math.cbrt(a),-c.asymmetry*(n-z)**2/a,(a%2?0:z%2?-1:1)*c.pairing/Math.sqrt(a)];const binding=terms.reduce((s,x)=>s+x,0);return {a,terms,binding,perNucleon:binding/a};}
const api={solve,coefficients};if(typeof module==='object'&&module.exports)module.exports=api;else root.AxiomeraMass=api;
})(globalThis);
