import {relevance} from './busqueda.mjs';
const controls=document.getElementById('search-controls');
const query=document.getElementById('search-query');
const type=document.getElementById('search-type');
const category=document.getElementById('search-category');
const level=document.getElementById('search-level');
const status=document.getElementById('search-status');
const container=document.getElementById('search-results');
const items=[...container.querySelectorAll('[data-search-item]')];
function update(){
 const filters={type:type.value,category:category.value,level:level.value};
 const ranked=items.map((item,index)=>({item,index,score:relevance(item.dataset,query.value,filters)})).sort((a,b)=>b.score-a.score||a.index-b.index);
 let count=0;
 for(const {item,score} of ranked){item.hidden=score<0;if(score>=0)count++;container.append(item);}
 status.textContent=count===0?'No se encontraron resultados.':`${count} resultado${count===1?'':'s'}`;
}
query.addEventListener('input',update);
for(const el of [type,category,level])el.addEventListener('change',update);
document.getElementById('search-reset').addEventListener('click',()=>{for(const el of [query,type,category,level])el.value='';update();query.focus();});
controls.hidden=false;update();
