import React from 'react';
import {AbsoluteFill, Audio, Composition, interpolate, registerRoot, spring, staticFile, useCurrentFrame, useVideoConfig, Sequence} from 'remotion';

const G='#41F39A', B='#4389FF', W='#F6F8FA', M='#98A6B5', BG='#06080B';
const clamp={extrapolateLeft:'clamp',extrapolateRight:'clamp'} as const;
const ease=(x:number)=>1-Math.pow(1-Math.max(0,Math.min(1,x)),3);
const lerp=(a:number,b:number,t:number)=>a+(b-a)*t;
const timing=[0,7,14,22,34,45,54,60];
const headlines=['TECHNOLOGY','GLOBAL ECONOMY','SPORT & CULTURE','THE NEXT BIG QUESTION'];
const questions=['Will AI transform the workforce?','Will Bitcoin reach a new high?','Will Africa lead the next tech wave?','Will the defending champion win again?'];
const captions=[
 'Every second, the world changes. And everyone has an opinion about what happens next.',
 'But what if your perspective could be more than just another opinion?',
 'Introducing TPredMarket. Where conversations become predictions, and perspectives become participation.',
 'From technology and finance to sports and culture. Discover what matters. Explore different perspectives. Take a position on what you believe happens next.',
 'The future isn’t understood alone. Connect with curious minds. Challenge perspectives. Start conversations. Decide for yourself.',
 'Built for Africa. Created for the curious. For a generation that doesn’t just watch the world change, but participates in the conversation.',
 'What’s your prediction? TPredMarket. The world is in play.'
];
const font='Inter, Arial, sans-serif';
const label:React.CSSProperties={fontSize:24,letterSpacing:5,fontWeight:700,color:M,textTransform:'uppercase'};
const center:React.CSSProperties={display:'flex',alignItems:'center',justifyContent:'center'};
function Title({lines,t,delay=0,size=94,accent=-1}:{lines:string[],t:number,delay?:number,size?:number,accent?:number}){
 return <div style={{fontFamily:font,fontWeight:900,letterSpacing:-size*.055,fontSize:size,lineHeight:.99}}>
 {lines.map((line,i)=>{const p=ease((t-delay-i*.17)/.48);return <div key={i} style={{overflow:'hidden',paddingBottom:8}}><div style={{transform:'translateY('+((1-p)*110)+'%) scale('+(.94+.06*p)+')',opacity:p,filter:'blur('+((1-p)*8)+'px)',color:i===accent?G:W}}>{line}</div></div>})}
 </div>;
}
function Wordmark({size=120}:{size?:number}){return <div style={{fontSize:size,fontWeight:850,letterSpacing:-size*.058,color:W,fontFamily:font}}>TPred<span style={{color:G}}>Market</span><span style={{color:B}}>.</span></div>}
function Atmosphere({t,scene}:{t:number,scene:number}){
 const x=45+19*Math.sin(t*.23), y=42+22*Math.cos(t*.2);
 return <AbsoluteFill style={{background:scene===6?'#050608':'radial-gradient(ellipse at '+x+'% '+y+'%, #142329 0%, '+BG+' 58%)'}}>
 <div style={{position:'absolute',inset:0,backgroundImage:'linear-gradient(#a0b8ce0a 1px, transparent 1px), linear-gradient(90deg,#a0b8ce0a 1px,transparent 1px)',backgroundSize:'76px 76px',transform:'perspective(1000px) rotateX(16deg) scale(1.35) translateY('+((t*13)%76)+'px)',opacity:scene===6?.08:.65}}/>
 <svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
 <defs><linearGradient id="flow"><stop stopColor={G}/><stop offset="1" stopColor={B}/></linearGradient></defs>
 {Array.from({length:9},(_,i)=><path key={i} d={'M -120 '+(1260+i*32)+' Q 300 '+(1080-i*35+Math.sin(t*.8+i)*90)+' 540 '+(1110+i*8)+' T 1200 '+(640+i*38)} stroke="url(#flow)" strokeWidth={i===3?2.5:1} opacity={.04+(i===3?.19:0)} fill="none"/>)}
 </svg>
 <div style={{position:'absolute',inset:0,background:'linear-gradient(0deg,#050608 0%,transparent 28%,transparent 82%,#050608aa 100%)'}}/>
 </AbsoluteFill>;
}
const panel:React.CSSProperties={background:'linear-gradient(140deg,#202b34ee,#10151bee)',border:'1.5px solid #52627470',borderRadius:30,boxShadow:'0 30px 90px #0009',padding:30};
function Lines({t,small=false}:{t:number,small?:boolean}){
 const path=(phase:number)=>Array.from({length:46},(_,i)=>{const x=i*10.8;const y=100+Math.sin(i*.39+phase)*20+Math.cos(i*.89+phase)*7+(phase===0?-i*.74:i*.65);return (i?'L':'M')+x+' '+y}).join(' ');
 const p=Math.max(0,Math.min(1,t/1.3));
 return <svg viewBox="0 0 490 180" width="100%" height={small?122:190}>
 <defs><clipPath id={'chart'+(small?'s':'l')}><rect width={490*p} height="180"/></clipPath></defs>
 {[30,70,110,150].map(y=><line key={y} x1="0" x2="490" y1={y} y2={y} stroke="#64788c" opacity=".22" strokeDasharray="5 7"/>)}
 <g clipPath={'url(#chart'+(small?'s':'l')+')'}><path d={path(0)} stroke={G} fill="none" strokeWidth="4" strokeLinejoin="round"/><path d={path(2.9)} stroke={B} fill="none" strokeWidth="4" strokeLinejoin="round"/></g>
 </svg>;
}
function Market({t,question=questions[0],compact=false,selected=false}:{t:number,question?:string,compact?:boolean,selected?:boolean}){
 return <div style={{...panel,padding:compact?22:28}}>
 <div style={{...label,fontSize:17,letterSpacing:3}}>Illustrative market</div>
 <div style={{fontSize:compact?31:37,fontWeight:760,lineHeight:1.16,marginTop:15}}>{question}</div>
 {!compact&&<Lines t={t}/>}
 <div style={{display:'flex',gap:12,marginTop:20}}>
 {[['YES',G],['NO',B]].map(([name,c])=><div key={name} style={{flex:1,...center,height:compact?64:72,borderRadius:16,fontSize:28,fontWeight:850,color:selected&&name==='YES'?BG:c,background:selected&&name==='YES'?G:c+'18',border:'1px solid '+c+'80',boxShadow:selected&&name==='YES'?'0 0 28px '+G+'55':'none'}}>{name}</div>)}
 </div></div>;
}
function Phone({t,talks=false}:{t:number,talks?:boolean}){
 const tilt=Math.sin(t*.7)*5;
 return <div style={{width:540,height:980,position:'relative',borderRadius:74,padding:12,background:'linear-gradient(140deg,#d0dae0,#323a45 28%,#10151d 54%,#697686)',boxShadow:'0 70px 130px #000b,0 0 75px #367e9930',transform:'perspective(1800px) rotateY('+tilt+'deg) rotateX(4deg)'}}>
 <div style={{height:'100%',borderRadius:63,overflow:'hidden',background:'#090e14',border:'3px solid #030405',padding:'58px 28px 28px',boxSizing:'border-box'}}>
 <div style={{position:'absolute',width:134,height:29,background:'#030405',top:25,left:203,borderRadius:24}}/>
 <Wordmark size={46}/><div style={{display:'flex',gap:26,fontSize:23,fontWeight:700,color:M,margin:'34px 0 22px'}}><span style={{color:talks?M:G}}>Markets</span><span style={{color:talks?G:M}}>TALKS</span></div>
 {talks?<><div style={{fontSize:42,fontWeight:850,marginBottom:25}}>The conversation.</div>{['What’s your perspective on AI?','The evidence matters.','I see it differently.'].map((s,i)=><div key={i} style={{...panel,marginTop:18,padding:23}}><div style={{display:'flex',alignItems:'center',gap:12,marginBottom:13}}><div style={{width:35,height:35,borderRadius:30,background:i%2?B:G}}/><div style={{color:M,fontSize:18}}>Community discussion</div></div><div style={{fontSize:28,fontWeight:650}}>{s}</div><div style={{fontSize:18,color:M,marginTop:18}}>Discuss　 ·　 Reply</div></div>)}</>:<><Market t={t} selected={t>4.5}/><div style={{marginTop:22}}><Market t={t} compact question={questions[2]}/></div></>}
 <div style={{display:'flex',justifyContent:'space-between',fontSize:18,color:M,marginTop:28}}><span>Explore</span><span>Markets</span><span>TALKS</span><span>Profile</span></div>
 </div></div>;
}
function Floating({children,x,y,t,delay=0,rotate=0,width=440}:{children:React.ReactNode,x:number,y:number,t:number,delay?:number,rotate?:number,width?:number}){
 const p=ease((t-delay)/.7);
 return <div style={{position:'absolute',left:x,top:y,width,opacity:p,transform:'translateY('+((1-p)*140+Math.sin(t*1.7+delay)*13)+'px) rotate('+rotate+'deg) scale('+(.84+.16*p)+')'}}>{children}</div>;
}
function Network({t}:{t:number}){
 const outline='M 280 210 L 390 142 523 136 600 190 670 203 698 255 775 298 710 350 650 365 630 450 560 535 530 652 475 735 420 675 384 570 370 465 298 390 225 365 182 288 Z';
 const pts=[[315,285],[378,330],[450,235],[557,310],[625,370],[516,465],[450,555],[480,655],[295,360],[565,555],[700,300]];
 return <svg viewBox="0 0 960 850" style={{width:950,height:850,overflow:'visible'}}>
 <defs><radialGradient id="aura"><stop stopColor={G} stopOpacity=".27"/><stop offset="1" stopColor={B} stopOpacity="0"/></radialGradient></defs>
 <ellipse cx="480" cy="430" rx="380" ry="390" fill="url(#aura)"/>
 <path d={outline} fill="#152d2c" stroke={G} strokeWidth="2.4" strokeLinejoin="round" opacity=".85"/>
 {pts.map(([x,y],i)=><g key={i}>{[1,3].map((offset,j)=>{const q=pts[(i+offset)%pts.length];return <path key={j} d={'M'+x+' '+y+' Q'+((x+q[0])/2)+' '+(Math.min(y,q[1])-65)+' '+q[0]+' '+q[1]} stroke={j?B:G} fill="none" opacity={.23+.18*Math.sin(t*2+i)} strokeWidth="1.8"/>})}<circle cx={x} cy={y} r={12+5*Math.sin(t*3+i)} fill="none" stroke={i%2?B:G} opacity=".45"/><circle cx={x} cy={y} r="4.5" fill={i%2?B:G}/></g>)}
 </svg>;
}
function Scene({n}:{n:number}){
 const f=useCurrentFrame(),{fps}=useVideoConfig(),t=f/fps, duration=timing[n+1]-timing[n];
 const reveal=spring({frame:f,fps,config:{damping:20,stiffness:80,mass:1.2}});
 const out=interpolate(t,[duration-.25,duration],[1,0],clamp);
 const section=Math.min(3,Math.floor(t/Math.max(1,duration/4)));
 let body:React.ReactNode;
 if(n===0)body=<>
 <div style={{position:'absolute',top:178,left:70,right:90,...label,color:G}}>The world in motion</div>
 {headlines.map((s,i)=><Floating key={s} x={i%2?485:72} y={285+i*145} t={t} delay={i*.24} rotate={i%2?5:-6} width={510}><div style={{...panel,fontSize:28,fontWeight:800,letterSpacing:1,opacity:.7}}>{s}<div style={{height:3,width:'70%',background:i%2?B:G,marginTop:24}}/></div></Floating>)}
 <div style={{position:'absolute',left:76,right:100,top:845}}><Title t={t} delay={.6} lines={['THE WORLD','NEVER STOPS.']} size={110}/><div style={{marginTop:42}}><Title t={t} delay={3.25} lines={['NEITHER DO','YOUR OPINIONS.']} size={83} accent={1}/></div></div>
 </>;
 else if(n===1)body=<>
 {['What happens next?','I see it differently.','Let’s look at the evidence.','What do you think?'].map((s,i)=><Floating key={s} x={i%2?480:62} y={240+i*190} t={t} delay={i*.18} width={500} rotate={i%2?8:-7}><div style={{...panel,fontSize:29,color:M,opacity:Math.max(.1,1-ease((t-2.1)/.6))}}>{s}</div></Floating>)}
 <div style={{position:'absolute',left:75,right:100,top:630}}><Title t={t} delay={1.4} lines={['WHAT IF YOUR','PERSPECTIVE','COULD BE MORE','THAN JUST','AN OPINION?']} size={90} accent={4}/></div>
 </>;
 else if(n===2)body=<>
 <svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0}}><path d={'M 0 480 Q '+(400*reveal)+' 500 540 500'} stroke={G} strokeWidth="5" fill="none" opacity={reveal}/><path d={'M1080 520 Q '+(1080-400*reveal)+' 500 540 500'} stroke={B} strokeWidth="5" fill="none" opacity={reveal}/></svg>
 <div style={{position:'absolute',top:300,left:70,right:70,textAlign:'center',opacity:reveal,transform:'scale('+(.8+.2*reveal)+')'}}><div style={label}>Introducing</div><Wordmark size={126}/><div style={{fontSize:35,fontWeight:800,letterSpacing:3,marginTop:17}}>THE WORLD IS IN PLAY.</div></div>
 <div style={{position:'absolute',top:680,left:270,transform:'translateY('+((1-ease((t-.6)/1.2))*430)+'px) scale(.79)',transformOrigin:'top center',opacity:ease((t-.6)/.7)}}><Phone t={t}/></div>
 </>;
 else if(n===3)body=<>
 <div style={{position:'absolute',top:158,left:75,right:95}}><div style={label}>Real-world questions</div><Title key={section} t={t-section*3} lines={[['DISCOVER.','ANALYZE.','PREDICT.','PARTICIPATE.'][section]]} size={100} accent={0}/></div>
 <div style={{position:'absolute',left:270,top:475,transform:'scale(.94) translateY('+((1-reveal)*260)+'px)',transformOrigin:'top center'}}><Phone t={t}/></div>
 <Floating x={40} y={620} t={t} delay={.75} rotate={-6} width={420}><Market t={t} question={questions[1]} compact/></Floating>
 <Floating x={612} y={1060} t={t} delay={2.3} rotate={5} width={390}><Market t={t} question={questions[3]} compact/></Floating>
 <div style={{position:'absolute',left:74,top:1515,...label,fontSize:19}}>Interface illustration · not live market data</div>
 </>;
 else if(n===4)body=<>
 <div style={{position:'absolute',top:170,left:76,right:95}}><div style={label}>TPredMarket TALKS</div><Title t={t} lines={['NOT JUST','A PLATFORM.']} size={106}/></div>
 <div style={{position:'absolute',top:465,left:270,transform:'scale('+lerp(.9,.66,ease((t-4)/3))+') translateY('+(-80*ease((t-4)/3))+'px)',transformOrigin:'top center',opacity:1-.8*ease((t-4)/3)}}><Phone t={t} talks/></div>
 <div style={{position:'absolute',top:550,left:65,opacity:ease((t-3.6)/2),transform:'scale('+lerp(.7,1,ease((t-3.6)/2))+')'}}><Network t={t}/></div>
 <div style={{position:'absolute',top:1320,left:76,right:95}}><Title t={t} delay={5} lines={['A COMMUNITY','OF THINKERS.']} size={91} accent={1}/></div>
 </>;
 else if(n===5){const beat=Math.min(3,Math.floor(t/2.25));body=<>
 <div style={{position:'absolute',top:330,left:70,opacity:.45}}><Network t={t}/></div>
 <div style={{position:'absolute',top:185,left:76,...label,color:G}}>Built for Africa</div>
 <div style={{position:'absolute',left:76,right:95,top:690}}><Title key={beat} t={t-beat*2.25} lines={ [['THINK','DIFFERENTLY.'],['QUESTION','EVERYTHING.'],['SEE BEYOND','THE HEADLINES.'],['BE PART OF','WHAT’S NEXT.']][beat]} size={113} accent={1}/></div>
 <div style={{position:'absolute',left:76,right:110,top:1160,height:5,background:'#283039'}}><div style={{height:5,width:(t/9*100)+'%',background:'linear-gradient(90deg,'+G+','+B+')'}}/></div>
 </>;}
 else body=<>
 <div style={{position:'absolute',top:340,left:80,right:100}}><Title t={t} lines={['EVERYONE HAS','AN OPINION.']} size={86}/><div style={{marginTop:42}}><Title t={t} delay={.9} lines={['WHAT’S YOUR','PREDICTION?']} size={100} accent={1}/></div></div>
 <div style={{position:'absolute',top:940,left:60,right:60,textAlign:'center',opacity:ease((t-1.6)/.65),transform:'scale('+(.95+.05*ease((t-1.6)/.65))+')'}}><Wordmark size={125}/><div style={{fontWeight:800,fontSize:39,letterSpacing:3,marginTop:22}}>THE WORLD IS IN PLAY.</div><div style={{margin:'65px auto 0',width:600,padding:'24px 0',borderRadius:70,background:W,color:BG,fontWeight:850,fontSize:32}}>JOIN THE COMMUNITY</div></div>
 <div style={{position:'absolute',bottom:245,left:90,right:100,textAlign:'center',color:'#CED5DD',fontSize:26,lineHeight:1.4}}>18+. Real-money participation involves risk.<br/>Terms and eligibility apply.</div>
 </>;
 const fade=n===6?1:out;
 const chunks=captions[n].split(/(?<=\.|\?|,)\s+/);
 const idx=Math.min(chunks.length-1,Math.floor(t/duration*chunks.length));
 return <AbsoluteFill style={{fontFamily:font,color:W,background:BG,opacity:fade}}>
 <Atmosphere t={t+timing[n]} scene={n}/>
 <div style={{position:'absolute',left:76,top:92,fontSize:20,fontWeight:750,letterSpacing:3,color:'#B8C3CC'}}>TPREDMARKET<span style={{color:G}}> / </span>THE WORLD IS IN PLAY</div>
 {body}
 {n!==6&&<div style={{position:'absolute',bottom:180,left:90,right:115,textAlign:'center'}}><span style={{fontSize:37,fontWeight:700,lineHeight:1.28,background:'#06080be8',boxDecorationBreak:'clone',padding:'5px 12px',color:W}}>{chunks[idx]}</span></div>}
 </AbsoluteFill>;
}
const Film:React.FC<{hasNarration:boolean}> = ({hasNarration})=><AbsoluteFill style={{background:BG}}>
 <Audio src={staticFile('score.wav')} volume={hasNarration?.42:.8}/>
 {hasNarration&&<Audio src={staticFile('narration-timed.mp3')} volume={1}/>}
 {timing.slice(0,-1).map((start,n)=><Sequence key={n} from={start*60} durationInFrames={(timing[n+1]-start)*60} name={['The hook','The question','The reveal','The experience','TALKS','The movement','Final statement'][n]}><Scene n={n}/></Sequence>)}
 </AbsoluteFill>;
function Root(){return <Composition id="TPredMarket" component={Film} durationInFrames={3600} fps={60} width={1080} height={1920} defaultProps={{hasNarration:false}}/>}
registerRoot(Root);
