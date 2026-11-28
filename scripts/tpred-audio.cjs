// Original 120 BPM cinematic synth score. No external assets or APIs.
const fs=require('node:fs');const rate=44100,duration=30,n=rate*duration;
const b=Buffer.alloc(44+n*2);b.write('RIFF');b.writeUInt32LE(b.length-8,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(rate,24);b.writeUInt32LE(rate*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*2,40);
const tau=2*Math.PI,sin=Math.sin,exp=Math.exp;let seed=1234567,last=0;
const hits=[.5,1,2,3.5,6,6.5,7,8,9.5,12,12.5,13,16.75,17.5,19,22,22.5,23,24.5,26.5,27.5];
for(let i=0;i<n;i++){const t=i/rate;seed=(Math.imul(seed,1664525)+1013904223)>>>0;const noise=seed/2147483648-1,high=noise-last;last=noise;const q=t%.5,half=t%.25;const note=[55,55,65.406,49][Math.floor(t/2)%4];const intensity=t<6?.48:t<12?.7:t<22?1:.83;const kick=sin(tau*(48*q+50*(1-exp(-q*35))/35))*exp(-q*15);const bass=(sin(tau*note*t)+.22*sin(tau*note*2*t))*exp(-q*4);const hat=high*exp(-half*52);const snare=(noise*.6+sin(tau*180*q)*.3)*exp(-q*26)*(Math.floor(t*2)%2);const arpf=note*[4,6,8,6,4,8,6,3][Math.floor(t*4)%8];const arp=(sin(tau*arpf*half)+.17*sin(tau*arpf*2*half))*exp(-half*9);const pad=(sin(tau*note*t)+sin(tau*note*1.5*t)+sin(tau*note*2.005*t))*.03;
let s=intensity*(.24*kick+.13*bass+.035*hat+.055*snare+.06*arp+pad);for(const h of hits){const a=t-h;if(a>=0&&a<.7)s+=.085*sin(tau*(490*a+260*(1-exp(-a*12))/12))*exp(-a*13)+.06*high*exp(-a*24);}
for(const h of [6,12,22]){const a=t-h;if(a>=-.65&&a<0){const p=(a+.65)/.65;s+=.09*high*p*p+.04*sin(tau*(140*(a+.65)+800*(a+.65)**2))*p;}if(a>=0&&a<1)s+=.24*sin(tau*(42*a+36*(1-exp(-a*8))/8))*exp(-a*5);}
if(t>=13&&t<16.75){const k=(t-13)%.125;s+=.055*sin(tau*1200*k)*exp(-k*55);}
const fade=Math.min(1,t*8,(duration-t)*2.5);b.writeInt16LE(Math.round(32767*Math.tanh(s*1.5)*Math.max(0,fade)),44+i*2);}
fs.mkdirSync('public',{recursive:true});fs.writeFileSync('public/tpred-soundtrack.wav',b);console.log('Generated original TPredMarket score (30s).');
