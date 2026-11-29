import {mkdirSync,writeFileSync} from 'node:fs';
const sr=44100,N=60*sr,TAU=2*Math.PI;
const data=Buffer.alloc(44+N*4);data.write('RIFF');data.writeUInt32LE(data.length-8,4);data.write('WAVEfmt ',8);data.writeUInt32LE(16,16);data.writeUInt16LE(1,20);data.writeUInt16LE(2,22);data.writeUInt32LE(sr,24);data.writeUInt32LE(sr*4,28);data.writeUInt16LE(4,32);data.writeUInt16LE(16,34);data.write('data',36);data.writeUInt32LE(N*4,40);
let seed=213;const noise=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296*2-1};
const sin=(f,t)=>Math.sin(TAU*f*t);const hit=(t,a,d)=>t>=a&&t<a+d?Math.exp(-6*(t-a)/d):0;
const cues=[0.45,3.3,7,14,22,25,28,31,34,45,47.25,49.5,51.75,54,58.2];
const swells=[6,13,21,33,44,53];
const chords=[[55,82.41,130.81],[49,73.42,123.47],[43.65,65.41,110],[51.91,77.78,123.47]];
let low=0;
for(let i=0;i<N;i++){const t=i/sr, n=noise();low=.97*low+.03*n;const bright=n-low;const gain=t<14?.44:t<34?.76:t<45?.82:t<54?1:.5;
const chord=chords[Math.floor(t/4)%4];let pad=0;for(let j=0;j<3;j++){const f=chord[j];pad+=(sin(f,t)+.25*sin(f*2.003,t)+.16*sin(f*4.001,t))*.045;}pad*=.7+.3*sin(.17,t);
const beat=t%0.5,heart=t%1.15;
const kick=(t<14?.12:.25)*Math.exp(-beat*19)*Math.sin(TAU*(47*beat+2.6*(1-Math.exp(-beat*35))));
const heartbeat=t<7?.34*(Math.exp(-heart*30)*sin(52,heart)+.5*hit(heart,.18,.23)*sin(62,heart)):0;
const hats=t>14&&t<54?.045*bright*Math.exp(-(t%.25)*55):0;
const arpNotes=[220,261.63,329.63,392,329.63,261.63,246.94,329.63], step=Math.floor(t/.25), arpt=t%.25;
const arp=t>14&&t<54?.055*Math.exp(-arpt*9)*(sin(arpNotes[step%8],arpt)+.24*sin(arpNotes[step%8]*2,arpt)):0;
let impacts=0;for(const a of cues){const d=t-a;if(d>=0&&d<1.1)impacts+=.22*Math.exp(-d*6)*sin(42,d)+.035*bright*Math.exp(-d*13);}
let riser=0;for(const a of swells){const d=t-a;if(d>=0&&d<1)riser+=.055*d*d*(bright+.45*sin(140+360*d,d));}
let brand=0;for(const [a,f] of [[57.8,523.25],[58.15,659.25],[58.55,783.99]]){const d=t-a;if(d>=0&&d<1.3)brand+=.14*Math.exp(-d*3.8)*(sin(f,d)+.25*sin(f*2,d));}
const tail=Math.min(1,(60-t)*2), fade=Math.min(1,t*3);const mid=(pad*gain+kick*gain+heartbeat+hats+arp+impacts+riser+brand)*tail*fade;
const side=.022*sin(chord[1]*1.006,t)*gain*tail+.015*arp*sin(.7,t);for(let c=0;c<2;c++){const sample=Math.tanh((mid+(c?side:-side))*1.3);data.writeInt16LE(Math.round(sample*29000),44+i*4+c*2);}
}
mkdirSync('public',{recursive:true});writeFileSync('public/score.wav',data);console.log('Original 60-second stereo score and transition SFX generated.');