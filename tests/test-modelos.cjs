const assert=require('node:assert/strict');const M=require('./modelos.js');const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,`${a} != ${b}`);near(M.wave(0,0,1,2,1),0);near(M.wave(.5,0,1,2,1),1);near(M.wave(.5,1,1,2,1),1);near(M.wave(2,.5,0,2,1),0);near(M.waveSpeed(2,3),6);near(M.nuclei(0,1000,20),1000);near(M.nuclei(20,1000,20),500);near(M.nuclei(40,1000,20),250);near(M.decayConstant(20)*M.nuclei(20,1000,20),Math.LN2*25);near(M.omega(1,4),2);near(M.oscillator(0,.5,1,4),.5);near(M.oscillator(Math.PI,.5,1,4),.5);near(M.energy(.5,4),.5);console.log('13 comprobaciones numéricas superadas');// RC4: casos límite y continuidad en el ciclo de reproducción.
let extra=0;
for(let i=1;i<=30;i++){const f=i/10;near(M.wave(0.37,0,1.8,2.3,f),M.wave(0.37,10,1.8,2.3,f));extra++;}
near(M.nuclei(500,1000,100),31.25);extra++;
near(M.nuclei(20,0,20),0);extra++;
near(M.oscillator(0,0,0.5,20),0);extra++;
near(M.energy(0,20),0);extra++;
for(const [m,k] of [[0.5,20],[5,1]]){near(M.oscillator(2*Math.PI/M.omega(m,k),1,m,k),1);extra++;}
console.log(`${extra} comprobaciones adicionales superadas`);
