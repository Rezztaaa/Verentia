"use strict";
const config = window.AXIOMERA || {};
const platforms = [
 ['youtube','YouTube','youtube.com','Vídeos y explicaciones'],
 ['instagram','Instagram','instagram.com','Imágenes y divulgación breve'],
 ['tiktok','TikTok','tiktok.com','Vídeos cortos'],
 ['x','X','x.com','Actualidad científica'],
 ['bluesky','Bluesky','bsky.app','Conversación científica']
];
function safeURL(raw, host){try{const u=new URL(raw);return u.protocol==='https:' && !u.username && !u.password && (u.hostname===host || u.hostname==='www.'+host) && u.pathname!=='/' ? u.href : null;}catch{return null;}}
const list=document.querySelector('#social-links');
if(list){for(const [key,name,host,desc] of platforms){const url=safeURL(config[key],host);const item=document.createElement(url?'a':'div');item.className='social-item'+(url?' active':'');if(url)item.href=url;const icon=document.createElement('span');icon.className='social-symbol';icon.setAttribute('aria-hidden','true');icon.textContent={youtube:'▶',instagram:'◎',tiktok:'♪',x:'𝕏',bluesky:'✦'}[key];const body=document.createElement('span');const title=document.createElement('strong');title.textContent=name;const sub=document.createElement('small');sub.textContent=desc;body.append(title,sub);const state=document.createElement('span');state.className='social-state';state.textContent=url?'Abrir ↗':'Próximamente';item.append(icon,body,state);list.append(item);}}
const contact=document.querySelector('#contact-link');
if(contact && typeof config.email==='string' && /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(config.email)){const a=document.createElement('a');a.className='primary';a.href='mailto:'+config.email;a.textContent='Escribir a '+config.email;contact.replaceChildren(a);}
const toggle=document.querySelector('#menu-toggle'), nav=document.querySelector('#main-nav');
if(toggle && nav){const mq=matchMedia('(max-width: 720px)');function setOpen(open){toggle.setAttribute('aria-expanded',String(open));nav.hidden=mq.matches&&!open;}function reset(){toggle.hidden=!mq.matches;setOpen(false);}toggle.addEventListener('click',()=>setOpen(toggle.getAttribute('aria-expanded')!=='true'));nav.addEventListener('click',e=>{if(e.target.closest('a'))setOpen(false);});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){setOpen(false);toggle.focus();}});mq.addEventListener('change',reset);reset();}
