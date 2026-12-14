import React from 'react'
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i))

function Lotus(){
 return <g stroke="#af5f52" strokeWidth=".8">
 {[-58,-39,-19,0,19,39,58].map(a=><use key={a} href="#silkPetal" transform={'rotate('+a+') scale(.8 '+(1-Math.abs(a)/185)+')'}/>)}
 <ellipse cy="-17" rx="24" ry="10" fill="#cf8430"/>
 {repeat(13,i=><circle key={i} cx={i*3.4-20} cy={-19-6*Math.sin(i*.26)} r="2.3" fill="#ffe892" stroke="#c58b32"/>)}
 {[-72,72,-42,42,0].map(a=><use key={a} href="#silkPetal" transform={'rotate('+a+') scale(.88 '+(.47+Math.abs(a)/340)+')'}/>)}
 </g>
}

function Pond(){
 return <svg className="lotusBank" viewBox="0 0 480 340" overflow="visible">
 <g fill="none" stroke="#466d59" strokeWidth="4">
 <path d="M4 352Q135 180 81 92M131 358Q172 301 237 214M230 360Q353 292 370 270M45 359Q185 247 164 147"/>
 </g>
 {[[16,232,-38,1.4],[128,289,13,1.2],[280,313,12,1],[2,330,26,1.55],[401,348,-12,.96]].map(([x,y,r,s],i)=><use key={i} href="#fanLeaf" transform={'translate('+x+' '+y+') rotate('+r+') scale('+s+')'}/>)}
 {[[83,111,-14,1.08],[239,217,12,.92],[375,277,23,.54],[73,307,5,.81]].map(([x,y,r,s],i)=><g key={i} transform={'translate('+x+' '+y+') rotate('+r+') scale('+s+')'}><g className="lotusNod" style={{animationDelay:-i*1.3+'s'}}><use href="#pinkBloom"/></g></g>)}
 <g transform="translate(164 156) rotate(10) scale(.7)"><use href="#silkPetal"/><path fill="#456e61" d="M0 6Q-23 -2 -17 -35L0 -5L19 -38Q21 -4 0 6"/></g>
 </svg>
}

function Pearls(){
 return <svg className="pearlFall" viewBox="0 0 280 290">
 {repeat(4,i=><g key={i} transform={'translate('+(28+53*i)+' 0)'}><g className="pearlSwing" style={{animationDelay:-i*1.4+'s'}}>
 <path d={'M0 0V'+(227-45*i)} stroke="#b17937" strokeWidth="1.5"/>
 {repeat(15-3*i,j=><circle key={j} cy={j*15+6} r={j%3?3:5} fill={j%3?'#fff9da':'#c78946'} stroke="#b47b40"/>)}
 <g transform={'translate(0 '+(227-45*i)+')'}>
 <path d="M0 0Q-25 30 0 37Q25 30 0 0Z" fill="#286361" stroke="#c58c42" strokeWidth="3"/>
 <path d="M0 8Q-13 27 0 31Q13 27 0 8Z" fill="#72aba0"/>
 <circle cy="44" r="4" fill="#e2af57"/></g></g></g>)}
 </svg>
}

export default function LotusCourt(){
 return <div className="lotusCourt">
 <svg width="0" height="0" style={{position:'absolute'}}>
 <defs>
 <linearGradient id="petalWash" x2=".18" y2="1"><stop stopColor="#ad2945"/><stop offset=".27" stopColor="#ed7885"/><stop offset=".73" stopColor="#ffc2ac"/><stop offset="1" stopColor="#fff1ce"/></linearGradient>
 <linearGradient id="jadeWash" x2=".7" y2=".8"><stop stopColor="#87a887"/><stop offset=".55" stopColor="#386e60"/><stop offset="1" stopColor="#143f43"/></linearGradient>
 <g id="silkPetal"><path d="M0 1Q-36 -20 0 -78Q34 -21 0 1Z" fill="url(#petalWash)" stroke="#b95a54"/>
 {[-9,0,9].map(x=><path key={x} d={'M0 -2Q'+x+' -33 0 -74'} stroke="#fff5cb" opacity=".65" fill="none" strokeWidth=".85"/>)}</g>
 <g id="pinkBloom"><Lotus/></g>
 <g id="fanLeaf" stroke="#dfbb72">
 <path d="M0 0Q-70 12 -91 -36Q-105 -66 -73 -67Q-61 -94 -29 -86Q-5 -105 19 -85Q56 -98 67 -70Q103 -73 92 -43Q76 2 0 0Z" fill="url(#jadeWash)" strokeWidth="1.7"/>
 {repeat(17,i=><path key={i} d={'M0 -2Q'+(i-8)*6+' -33 '+(i-8)*11+' '+(-88+Math.pow(i-8,2)*.7)} fill="none" strokeWidth=".8" opacity=".72"/>)}
 </g>
 </defs></svg>
 <svg className="courtArch" viewBox="0 0 1000 1000" preserveAspectRatio="none">
 <defs>
 <pattern id="brocade" width="42" height="49" patternUnits="userSpaceOnUse">
 <path d="M21 0Q21 14 0 24.5Q21 35 21 49Q21 35 42 24.5Q21 14 21 0ZM21 15Q9 24 21 34Q33 24 21 15Z" fill="none" stroke="#e2bd77" opacity=".55"/>
 </pattern>
 <path id="cusps" d="M30 1000V310Q30 233 81 223Q73 162 154 152Q159 99 273 99Q292 57 407 57Q465 52 500 13Q535 52 593 57Q708 57 727 99Q841 99 846 152Q927 162 919 223Q970 233 970 310V1000"/>
 <mask id="archMask"><rect width="1000" height="1000" fill="white"/><use href="#cusps" fill="black"/></mask>
 </defs>
 <g mask="url(#archMask)"><rect width="1000" height="1000" fill="#184d50"/><rect width="1000" height="1000" fill="url(#brocade)"/></g>
 <g fill="none" stroke="#cf9b4e"><use href="#cusps" strokeWidth="5"/><use href="#cusps" transform="translate(10 12) scale(.98 1)" strokeWidth="1.4"/></g>
 </svg>
 <div className="pondWater">{repeat(36,i=><b key={i} style={{left:(i*37%100)+'%',top:(i*23%98)+'%',width:2+i%7+'%',animationDelay:-i*.37+'s'}}/>)}</div>
 {[0,1].map(i=><div className="courtSide" key={i} style={{transform:i?'scaleX(-1)':'none'}}><Pearls/><Pond/></div>)}
 <svg className="floatingLotus" viewBox="-100 -90 200 120"><ellipse cy="9" rx="96" ry="7" fill="none" stroke="#ffe4a9" strokeWidth="2"/><use href="#pinkBloom"/></svg>
 {repeat(23,i=><span className="sunDust" key={i} style={{left:(6+i*47%88)+'%',bottom:i*31%77+'%',animationDelay:-i*.73+'s'}}/>)}
 </div>
}
