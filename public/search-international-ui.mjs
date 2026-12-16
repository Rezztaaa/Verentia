import {rank} from './search-international.mjs';
const q=document.querySelector('#intl-query'), lang=document.querySelector('#intl-lang'), type=document.querySelector('#intl-type'), results=document.querySelector('#intl-results'), status=document.querySelector('#intl-status');
const nodes=[...results.querySelectorAll('[data-search-item]')];
const entries=nodes.map(n=>n.dataset);
function update(){const ranked=rank(entries,q.value,{lang:lang.value,type:type.value});for(const n of nodes)n.hidden=true;for(const {index} of ranked){nodes[index].hidden=false;results.append(nodes[index]);}status.textContent=`${ranked.length} result${ranked.length===1?'':'s'}`;}
q.addEventListener('input',update);for(const n of [lang,type])n.addEventListener('change',update);document.querySelector('#intl-reset').addEventListener('click',()=>{q.value=lang.value=type.value='';update();q.focus();});document.querySelector('#intl-controls').hidden=false;update();
