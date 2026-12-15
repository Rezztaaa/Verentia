(function(root){'use strict';
function solve(n,h1,h2,t){if(![n,h1,h2,t].every(Number.isFinite)||n<0||h1<=0||h2<=0||t<0)throw new RangeError('Parámetros físicos inválidos');const a=Math.LN2/h1,b=Math.LN2/h2,d=Math.abs(b-a),p=n*Math.exp(-a*t);const q=d===0?n*a*t*Math.exp(-a*t):n*a*Math.exp(-Math.min(a,b)*t)*(-Math.expm1(-d*t))/d;return {parent:p,daughter:q,stable:Math.max(0,n-p-q),activityParent:a*p,activityDaughter:b*q};}
const api={solve};if(typeof module==='object'&&module.exports)module.exports=api;else root.AxiomeraBateman=api;
})(globalThis);
