'use strict';
const slider = document.getElementById('amplitud');
const output = document.getElementById('valor');
const wave = document.getElementById('onda');
const button = document.getElementById('pausa');
let running = !matchMedia('(prefers-reduced-motion: reduce)').matches;
let visible = true;
let phase = 0, last = null, frame = null;
function draw(){const a=Number(slider.value);output.value=a.toFixed(1);const points=[];for(let i=0;i<=180;i++){const x=20+i*2;const y=90-30*a*Math.sin(4*Math.PI*i/180-phase);points.push(`${i?'L':'M'}${x} ${y.toFixed(2)}`);}wave.setAttribute('d',points.join(' '));}
function tick(t){if(!running||document.hidden||!visible)return;if(last!==null)phase=(phase+Math.min(t-last,50)*0.002)%(2*Math.PI);last=t;draw();frame=requestAnimationFrame(tick);}
function sync(){button.textContent=running?'Pausar onda':'Reproducir onda';if(frame!==null)cancelAnimationFrame(frame);frame=null;last=null;if(running&&visible&&!document.hidden)frame=requestAnimationFrame(tick);}
slider.addEventListener('input',draw);button.addEventListener('click',()=>{running=!running;sync();});draw();sync();

if("IntersectionObserver" in window){new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();}).observe(wave.ownerSVGElement);}
document.addEventListener("visibilitychange",sync);
matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change",e=>{if(e.matches){running=false;sync();}});
