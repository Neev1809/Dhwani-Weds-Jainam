import React from 'react'

// All lighting and water positions use the original 1344 x 756 reference.
function PalacePanel({part,top,height}){
 const roof=part==='roof'
 return <div className={'mahalPanel '+part}>
 <svg viewBox={'0 '+top+' 1344 '+height} preserveAspectRatio="none" aria-hidden="true">
 <defs>
 <radialGradient id={part+'Light'}><stop stopColor="#fffef3"/><stop offset=".23" stopColor="#ffe68f" stopOpacity=".85"/><stop offset="1" stopColor="#ffbc47" stopOpacity="0"/></radialGradient>
 </defs>
 {part==='shore'?<>
 <defs>
 <image id="originalLake" href={globalThis.weddingArt} width="1344" height="756"/>
 {/* Blend the opposite bank into the two sparkle marks before slicing the scene. */}
 <radialGradient id="bankFade">
 <stop offset="68%" stopColor="white"/>
 <stop offset="100%" stopColor="white" stopOpacity="0"/>
 </radialGradient>
 <mask id="bankBlend" maskUnits="userSpaceOnUse" x="1170" y="600" width="174" height="156">
 <ellipse cx="1223" cy="641" rx="42" ry="36" fill="url(#bankFade)"/>
 <ellipse cx="1287" cy="699" rx="42" ry="37" fill="url(#bankFade)"/>
 </mask>
 <g id="palaceSource">
 <use href="#originalLake"/>
 <g mask="url(#bankBlend)"><use href="#originalLake" transform="translate(1344 0) scale(-1 1)"/></g>
 </g>
 </defs>
 <use className="wideShore" href="#palaceSource"/>
 </>:<image href={globalThis.weddingArt} width="1344" height="756" preserveAspectRatio="none"/>}
 {roof&&[122,1222].map((x,i)=><ellipse key={x} className="mahalGlow" style={{animationDelay:-i*2+'s'}} cx={x} cy="202" rx="40" ry="48" fill="url(#roofLight)"/>)}
 {part==='shore'&&<>

 {/* Split the skyline and reflections at y=600, keeping the pavilion at its original scale. */}
 <g className="portraitShore">
 <defs>

 <filter id="softEdge"><feGaussianBlur stdDeviation="3"/></filter>
 <mask id="pavilionMask" maskUnits="userSpaceOnUse" x="330" y="440" width="684" height="330">
 <path fill="white" filter="url(#softEdge)" d="M310 690H487L513 679L541 662V564L518 537L523 506L573 481L625 459L682 455L738 460L805 490L827 528L802 564V659L830 680L860 690H1030V780H310Z"/>
 </mask>
 </defs>
 <svg x="336" y="288" width="672" height="105" viewBox="0 288 1344 21" preserveAspectRatio="none">
 <use href="#palaceSource"/>
 </svg>
 <svg x="336" y="392" width="672" height="209" viewBox="0 309 1344 292" preserveAspectRatio="none">
 <use href="#palaceSource"/>
  {[[137,569],[230,569],[271,565],[1102,565],[1218,568]].map(([x,y],i)=><circle key={i} className="mahalGlow" cx={x} cy={y} r="11" style={{animationDelay:-.61*i+'s'}} fill="url(#shoreLight)"/>)}
 </svg>
 <svg x="336" y="600" width="672" height="96" viewBox="0 600 1344 91" preserveAspectRatio="none">
 <use href="#palaceSource"/>
  {Array.from({length:54},(_,i)=><path key={i} className="mahalRipple" d={`M${32+i*173%435+(i%2?798:0)} ${635+i*13%52}q9 -1 ${i%6*5+8} 0`} stroke="#fffbda" strokeLinecap="round" strokeWidth="1.4" style={{animationDelay:-i*.47+'s'}}/>)}
 </svg>
 <use href="#palaceSource" mask="url(#pavilionMask)"/>
 </g>
 <g className="wideShore">
  {[[137,569],[230,569],[271,565],[1102,565],[1218,568]].map(([x,y],i)=><circle key={i} className="mahalGlow" cx={x} cy={y} r="11" style={{animationDelay:-.61*i+'s'}} fill="url(#shoreLight)"/>)}
  {Array.from({length:54},(_,i)=><path key={i} className="mahalRipple" d={`M${32+i*173%435+(i%2?798:0)} ${635+i*13%52}q9 -1 ${i%6*5+8} 0`} stroke="#fffbda" strokeLinecap="round" strokeWidth="1.4" style={{animationDelay:-i*.47+'s'}}/>)}
 </g>
  {[[596,590],[614,571],[635,594],[651,568],[667,590],[679,573],[693,588],[711,593],[734,571],[747,588]].map(([x,y],i)=><circle key={i} className="mahalGlow" cx={x} cy={y} r="11" style={{animationDelay:-.61*i+'s'}} fill="url(#shoreLight)"/>)}
  <g transform="translate(672 686)">
 <circle className="mahalGlow" cy="-5" r="22" fill="url(#shoreLight)"/>
 <path className="ritualFire" fill="#ffcf56" d="M-7 0Q-10 -5 -4 -12Q-3 -7 -2 -8Q2 -14 0 -19Q10 -8 6 0Z"/>
 <path className="ritualFire" fill="#ffffda" d="M-3 0Q-7 -5 1 -11Q0 -7 4 -4L3 0Z"/>
 </g>
 </>}
 </svg></div>
}
export default function Wedding(){
 return <div className="mahalScene">
 <PalacePanel part="roof" top={0} height={268}/>
 <PalacePanel part="sky" top={268} height={20}/>
 <PalacePanel part="shore" top={288} height={468}/>
 </div>
}

export function Rituals(){
 return <><div className="rituals">{[['Wadi Prayan','6:00 AM'],['Baraat Swagat','10:00 AM'],['Pheras','12:52 PM']].map(([name,time])=><div key={name}><span>{name}</span><b>{time}</b></div>)}</div><p className="lunchW">Followed by lunch</p><div className="attire">Dress code: <b>Indian royal and ethnic</b></div></>
}
