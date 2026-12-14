const events=[
['Saturday, 30 January 2027','Sangeet Sandhya','<strong>7:00 PM onwards</strong><p>A little sparkle, a lot of dancing and a night to remember.<br>(Chovihar facility available)</p><div class="attire">Dress code: <b>Indo-western or suit up</b></div>','Smt. Champaben Champshi Devshi Nandu (Champabai Hall)','Adarsh Nagar, Jogeshwari Oshiwara Link Road, opposite Lotus Petrol Pump, Jogeshwari West, Mumbai 400102'],
['Sunday, 31 January 2027','Phoolon ki Holi<span>&amp; Mehndi</span>','<strong>11:00 AM onwards</strong><div class="attire">Dress code: <b>Pastel hues and floral vibes</b></div>','Aditya Banquets','8th Floor, R.M. Bhattad Road, near Kalpana Chawla Chowk, Ram Nagar, Mareve Nagar, Borivali West, Mumbai 400092'],
['Tuesday, 2 February 2027','The Wedding',null,'Jalaram Hall','N.S. Road No. 6, Hatkesh Society, JVPD Scheme, Vile Parle West, Mumbai 400049']];
import React,{useState,useRef,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i))
function Crystals({id}){
 return <>
 <svg className="crystals" preserveAspectRatio={id==="mobileCrop"?"xMidYMin meet":"none"} viewBox="0 205 739 260">
 <defs><clipPath id={id}><path d="M0 205H739V465H610L540 317H199L129 465H0Z"/></clipPath></defs>
 <image href={globalThis.couple} width="739" height="1600" clipPath={"url(#"+id+")"}/>
 {[[22,316],[89,390],[144,276],[226,220],[511,218],[594,277],[650,390],[718,316],[42,263],[693,256]].map(([x,y],i)=><path key={i} className="diamond" style={{animationDelay:-i*.73+'s'}} fill="#fffce0" transform={'translate('+x+' '+y+')'} d="M0 -14L2 -2L11 0L2 2L0 14L-2 2L-11 0L-2 -2Z"/>)}
 </svg>
 </>}
function WideDecor(){
 return <div className="wideDecor">
 <div className="chandelierLeft"><Crystals id="leftLights"/></div>
 <div className="chandelierRight"><Crystals id="rightLights"/></div>
 
 </div>
}
function DanceFloor(){
 return <svg className="danceFloor" viewBox="0 0 1440 252" preserveAspectRatio="none" aria-hidden="true">
 <defs>
  <linearGradient id="brass"><stop stopColor="#9c633d"/><stop offset=".14" stopColor="#ffe5b0"/><stop offset=".33" stopColor="#ac7150"/><stop offset=".5" stopColor="#ffdda5"/><stop offset=".67" stopColor="#ac7150"/><stop offset=".86" stopColor="#ffe5b0"/><stop offset="1" stopColor="#9c633d"/></linearGradient>
  <linearGradient id="marble" x2="0" y2="1"><stop stopColor="#131324"/><stop offset="1" stopColor="#080b1c"/></linearGradient>
  <linearGradient id="riser" x2="0" y2="1"><stop stopColor="#e8ad73"/><stop offset=".13" stopColor="#865039"/><stop offset=".48" stopColor="#332333"/><stop offset="1" stopColor="#100f21"/></linearGradient>
  <radialGradient id="candleReflection"><stop stopColor="#fffada" stopOpacity=".95"/><stop offset=".15" stopColor="#ffc87f" stopOpacity=".76"/><stop offset="1" stopColor="#fb8646" stopOpacity="0"/></radialGradient>
  <radialGradient id="stepFade"><stop offset=".35" stopColor="white"/><stop offset="1" stopColor="white" stopOpacity="0"/></radialGradient>
  <mask id="stairsMask"><ellipse cx="720" cy="70" rx="810" ry="123" fill="url(#stepFade)"/></mask>
  <clipPath id="parquet"><path d="M0 102H1440V252H0Z"/></clipPath>
 </defs>
 <g mask="url(#stairsMask)">{many(6,k=><g key={k}>
  <rect y={k*17} width="1440" height="17" fill="url(#riser)"/>
  <rect y={k*17} width="1440" height="1.7" fill="url(#brass)"/>
 </g>)}</g>
 <g clipPath="url(#parquet)">
  <rect width="1440" height="252" fill="url(#marble)"/>
  {many(7,i=>{const x=114+i*149,y=20+i*25;return <path key={i} d={`M720 ${159-y} L${720+x} 159 L720 ${159+y} L${720-x} 159Z M720 ${171-y} L${649+x} 159 L720 ${147+y} L${791-x} 159Z`} fill="url(#brass)" fillRule="evenodd"/>})}
  {many(2,k=><g key={k} transform={k?'translate(1440) scale(-1 1)':''}>{[38,96,167,264,360].map((x,i)=><ellipse key={x} cx={x} cy="159" rx={12+i*2} ry="144" opacity={.84-i*.12} fill="url(#candleReflection)"/>)}</g>)}
  <ellipse cx="720" cy="194" rx="155" ry="15" fill="#090819" opacity=".52"/>
 </g>
 </svg>
}

function Night(){return <><DanceFloor/><svg className="soloPair" viewBox="230 706 341 379" aria-hidden="true">
 <defs><clipPath id="dancingOutline"><path clipRule="evenodd" d="
 M235 1051 L238 1044 242 1027 244 1012 255 960 267 912 273 868 269 864 277 835 252 815
 Q259 796 280 769 L292 760 309 754 315 743 313 727 Q312 716 323 714 Q339 708 350 720
 L347 728 346 738 348 747 345 749 343 757 334 758 343 762 352 763 365 758
 Q368 744 381 743 L393 742 405 735 411 730 414 722 421 717 425 712 431 720 436 733
 Q463 763 473 837 Q478 877 459 916 Q485 967 532 1016 L565 1052
 Q523 1080 439 1079 Q363 1080 310 1046 L300 1044 303 1019 281 1018 259 1012 256 1029
 L251 1032 252 1055 Q240 1058 235 1051 Z
 M404 751 Q410 756 410 774 L420 773 435 764 Q436 749 431 736 L422 731 417 734 Z
 M332 856 L330 906 373 871 387 833 378 838 364 828 361 862 Z
 M301 898 L277 962 263 996 303 971 Z
 M276 814 L284 803 284 819 Z
 "/></clipPath></defs>
 <image href={globalThis.couple} width="739" height="1600" clipPath="url(#dancingOutline)"/>
 </svg>
 {['left','right'].map(side=><svg key={side} className={'wing '+side} viewBox="0 519 223 609"><image href={globalThis.couple} width="739" height="1600"/></svg>)}
 <svg className="ballroom" viewBox="0 519 739 609">
 <defs><clipPath id="hallCrop"><path d="M0 519H164V582H230V1084H570V582H574V519H739V1128H0Z"/></clipPath></defs>
 <image href={globalThis.couple} width="739" height="1600" clipPath="url(#hallCrop)"/>
 {[[14,684],[37,653],[72,696],[107,686],[130,714],[157,761],[180,748],[557,750],[583,765],[608,712],[630,684],[667,694],[700,652],[724,683]].map(([cx,cy],i)=><ellipse key={i} className="candleGlow" style={{animationDelay:-i*.31+'s'}} cx={cx} cy={cy} rx="7" ry="13" fill="#ffda80"/>)}
 </svg>
 </>
}
import Garden from './Garden.jsx'
function scatter(e){
 if(e.target.closest('button,a')||!e.currentTarget.classList.contains('active'))return
 const box=e.currentTarget.getBoundingClientRect()
 const layer=e.currentTarget.querySelector('.petalSpray')
 for(let i=0;i<22;i++){
 const p=document.createElement('i')
 const angle=Math.random()*Math.PI*2
 p.style.left=e.clientX-box.left+'px'
 p.style.top=e.clientY-box.top+e.currentTarget.scrollTop+'px'
 p.style.setProperty('--x',Math.cos(angle)*(60+Math.random()*130)+'px')
 p.style.setProperty('--y',-45-Math.random()*125+'px')
 p.style.background=['#ee5386','#ffac25','#fff4c1','#db3061'][i%4]
 p.style.animationDelay=Math.random()*.16+'s'
 layer.appendChild(p)
 setTimeout(()=>p.remove(),1900)
 }
}
import Wedding,{Rituals} from './Wedding.jsx'
import LotusCourt from './LotusCourt.jsx'
function Art({n}){
 return <div className="art" aria-hidden="true"><div className="stage">
 {n===0?<LotusCourt/>:n===1?<Night/>:n===2?<Garden/>:<Wedding/>}
 </div>{n!==0&&n!==3&&many(24,i=><b className="petal" key={i} style={{left:(i*37%100)+'%',animationDelay:-i*2.63+'s',animationDuration:(9+i%7)+'s'}}/>)}</div>
}
function Details({i}){
 const [date,title,time,hall,address]=events[i]
 return <div className="copy"><small>{date}</small><h2 dangerouslySetInnerHTML={{__html:title}}/>{i===2?<div className="time"><Rituals/></div>:<div className="time" dangerouslySetInnerHTML={{__html:time}}/>}<div className="venue"><span className="venueLabel">Venue:</span><strong>{hall}</strong><address>{address}</address>{i===2&&<p>Valet parking available</p>}</div><a className="mapLink" target="_blank" rel="noopener" href={'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent((i?hall:'Champabai Hall')+', '+address)}><svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path fillRule="evenodd" d="M12 1a8 8 0 0 0-8 8c0 5.5 8 14 8 14s8-8.5 8-14a8 8 0 0 0-8-8Zm0 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/></svg>View Location</a></div>
}
import Cover from './Cover.jsx'
function App(){
 const [active,set]=useState(0),[opened,open]=useState(false),[music,play]=useState(false),[video,show]=useState(false)
 const root=useRef(),audio=useRef()
 const moving=useRef(0)
 const go=i=>{
 if(i<0||i>3||i===active)return
 moving.current=Date.now()+950
 root.current.children[i].scrollTop=0
 set(i)
 }
 useEffect(()=>{
 const pane=root.current
 let delta=0,last=0,startY=0
 const move=dir=>{
 const page=pane.children[active]
 if(!opened||Date.now()<moving.current)return
 if(dir>0&&page.scrollTop+page.clientHeight<page.scrollHeight-2)return
 if(dir<0&&page.scrollTop>2)return
 go(active+dir)
 }
 function wheel(e){
 if(e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return
 const now=Date.now()
 if(now-last>180||delta*e.deltaY<0)delta=0
 last=now
 if(now<moving.current){delta=0;return}
 delta+=e.deltaY*(e.deltaMode?24:1)
 if(Math.abs(delta)>=38){move(Math.sign(delta));delta=0}
 }
 const down=e=>{startY=e.touches[0].clientY}
 const up=e=>{const d=startY-e.changedTouches[0].clientY;if(Math.abs(d)>55)move(Math.sign(d))}
 const key=e=>{if(['ArrowDown','PageDown'].includes(e.key))move(1);if(['ArrowUp','PageUp'].includes(e.key))move(-1)}
 pane.addEventListener('wheel',wheel,{passive:true})
 pane.addEventListener('touchstart',down,{passive:true})
 pane.addEventListener('touchend',up)
 window.addEventListener('keydown',key)
 return ()=>{pane.removeEventListener('wheel',wheel);pane.removeEventListener('touchstart',down);pane.removeEventListener('touchend',up);window.removeEventListener('keydown',key)}
 },[active,opened])
 const [needsTap,setNeedsTap]=useState(false)
 const manualPause=useRef(false)
 function playSong(){
 const track=audio.current
 if(!track)return
 manualPause.current=false
 track.muted=false
 track.play().catch(error=>{
 if(error.name!=='AbortError'&&track===audio.current)setNeedsTap(true)
 })
 }
 useEffect(()=>{
 const track=audio.current
 let url
 if(window.song){
 const [header,data]=window.song.split(',')
 const bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0))
 url=URL.createObjectURL(new Blob([bytes],{type:header.slice(5,header.indexOf(';'))}))
 }
 track.onloadedmetadata=()=>{track.currentTime=26}
 track.onplaying=()=>{play(true);setNeedsTap(false)}
 track.onpause=()=>play(false)
 track.onended=()=>{track.currentTime=26;playSong()}
 track.onerror=()=>setNeedsTap(true)
 track.src=url||'Mangal-Rang.mp3'
 function unlock(e){
 if(e.target?.closest?.('button,a')||manualPause.current||!track.paused)return
 playSong()
 }
 window.addEventListener('click',unlock,true)
 window.addEventListener('keydown',unlock,true)
 playSong()
 return ()=>{
 window.removeEventListener('click',unlock,true)
 window.removeEventListener('keydown',unlock,true)
 track.onplaying=track.onpause=track.onended=track.onloadedmetadata=track.onerror=null
 track.pause()
 if(url)URL.revokeObjectURL(url)
 }
 },[])
 function toggle(){
 if(video){show(false);return}
 const track=audio.current
 if(track.error){show(true);return}
 if(music){manualPause.current=true;track.pause();return}
 playSong()
 }
 function start(){
 if(!manualPause.current&&audio.current.paused)playSong()
 open(true);requestAnimationFrame(()=>go(1))
 }
 return <><audio ref={audio} preload="auto" playsInline/><main ref={root} tabIndex="0" className={opened?'open':''}>{many(4,n=><section onClick={n===2?scatter:undefined} data-n={n} key={n} className={active===n?'active':''} inert={active!==n}>
 {n===1&&<div className="topLights" aria-hidden="true"><Crystals id="mobileCrop"/><WideDecor/></div>}<Art n={n}/>{n===2&&<div className="petalSpray" aria-hidden="true"/>}{n===1&&<div className="spotlights" aria-hidden="true"><div/><div/></div>}
 {n===0?<Cover start={start} opened={opened}/>:<Details i={n-1}/>}
 {n>0&&<button className="step" onClick={()=>go(n===3?0:n+1)} aria-label={n===3?'Return to cover':'Next event'}>{n===3?'↑':'↓'}</button>}
 </section>)}</main>
 <button className={active===0&&!music&&!video?"music coverSound":"music"} aria-label={video?'Close music player':music?'Pause music':'Play Mangal Rang'} onClick={toggle}>{active===0&&!music&&!video?<span>{needsTap?"▶ Play music":"♫ Play music"}</span>:video?'×':music?'Ⅱ':'♫'}</button>
 {video&&<aside><iframe title="Mangal Rang — T-Series" src="https://www.youtube.com/embed/EF-7XiyKKKc?autoplay=1&start=26&loop=1&playlist=EF-7XiyKKKc&playsinline=1" allow="autoplay; encrypted-media; fullscreen"/><a href="https://www.youtube.com/watch?v=EF-7XiyKKKc" target="_blank" rel="noopener">Mangal Rang · YouTube ↗</a></aside>}</>
}
createRoot(document.getElementById('root')).render(<App/>)

