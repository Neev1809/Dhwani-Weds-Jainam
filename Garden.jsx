import React from 'react'
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
const colors=['#d73979','#ffad1e','#fff8da','#f87989','#b83d78','#ffc85c']
function Motifs(){
 return <svg width="0" height="0" style={{position:'absolute'}}><defs>
 <linearGradient id="brassH"><stop stopColor="#874519"/><stop offset=".23" stopColor="#ffda83"/><stop offset=".5" stopColor="#bc7426"/><stop offset=".82" stopColor="#ffe4a3"/><stop offset="1" stopColor="#8c4e15"/></linearGradient>
 <linearGradient id="wallH" x2=".8" y2=".5"><stop stopColor="#fff5d7"/><stop offset=".67" stopColor="#f4c99a"/><stop offset="1" stopColor="#ce9066"/></linearGradient>
 <linearGradient id="leafH" x2=".9" y2=".6"><stop stopColor="#214f36"/><stop offset=".64" stopColor="#699345"/><stop offset="1" stopColor="#c4d474"/></linearGradient>
 <linearGradient id="pinkH" x2="0" y2="1"><stop stopColor="#ffafae"/><stop offset=".45" stopColor="#ed6086"/><stop offset="1" stopColor="#be305f"/></linearGradient>
 <g id="leaflet"><path d="M0 0Q-21 -25 8 -53Q27 -22 0 0" fill="url(#leafH)"/><path d="M0 0Q7 -29 8 -49" stroke="#e1e28e" opacity=".65" fill="none"/></g>
 <g id="rosette">{repeat(10,i=><path key={i} transform={'rotate('+i*36+')'} d="M0 0C-20 -15 -7 -28 0 -23C12 -26 14 -12 0 0" fill="currentColor" stroke="#fff6ce" strokeOpacity=".4" strokeWidth=".8"/>)}
 {repeat(7,i=><ellipse key={i} transform={'rotate('+i*51.43+')'} cy="-7" rx="5" ry="8" fill="currentColor" stroke="#803a27" strokeOpacity=".18"/>)}
 <circle r="6" fill="#f79822"/><circle r="3" fill="#ffec86"/></g>
 <g id="bouquet">{repeat(13,i=><use key={i} href="#leaflet" transform={`rotate(${i*29}) translate(0 -18) scale(${.75+i%3*.18})`}/>)}
 {repeat(11,i=><use key={i} href="#rosette" color={colors[(i*5)%6]} transform={`rotate(${i*137}) translate(0 ${-13*Math.sqrt(i)}) scale(${.55+i%4*.1})`}/>)}</g>
 <g id="bellH" fill="url(#brassH)" stroke="#935720"><circle cy="5" r="5"/><path d="M-16 0Q-9 -3 -10 -11Q0 -32 10 -11Q9 -3 16 0Z"/><path d="M-15 -3H15" stroke="#ffe79b"/></g>
 <g id="vineH"><path d="M0 0Q15 65 0 146" stroke="#537039" strokeWidth="3" fill="none"/>{repeat(10,i=><use key={i} href="#leaflet" transform={`translate(5 ${i*14}) rotate(${i%2?133:-126}) scale(${.9-i*.05})`}/>)}{repeat(5,i=><use key={i} href="#rosette" color={i%2?'#fffbea':'#f36f99'} transform={`translate(${i%2?20:-15} ${i*29+23}) scale(.39)`}/>)}</g>
 <g id="wheelH" stroke="#aa6227" strokeWidth="3" fill="none"><circle r="48" strokeWidth="8"/><circle r="49" stroke="#ffdf95"/>{repeat(14,i=><path key={i} d="M0 0V-46" transform={'rotate('+i*360/14+')'}/>)}<circle r="10" fill="url(#brassH)"/></g>
 <g id="parapet"><path d="M0 0H110V128H0Z" fill="url(#wallH)"/><path d="M15 120V54Q10 38 31 35Q31 23 55 14Q79 23 79 35Q100 38 95 54V120Z" fill="#ffefd2" stroke="#d79c73" strokeWidth="3"/><path d="M0 2H110M0 122H110" stroke="#fff6d4" strokeWidth="6"/></g>
 </defs></svg>
}
function Bough({side}){
 return <svg className={'bough '+side} viewBox="0 0 480 440">
 { [350,245,308,162,105].map((y,i)=><g key={i} transform={`translate(${38+i*70} 0)`}><g className="hSwing" style={{animationDelay:-i*1.24+'s'}}>
 <path d={'M0 0V'+y} stroke="#a46732" strokeWidth="2"/>{repeat(Math.floor((y-30)/18),j=><use key={j} href="#rosette" color={j%5===0?'#dc3979':j%3?'#ffad17':'#ff772a'} transform={'translate(0 '+j*18+') scale(.51)'}/>)}<use href="#bellH" y={y}/></g></g>)}
 {repeat(8,i=><use key={i} href="#vineH" transform={`translate(${i*55} ${125-i*23}) rotate(${i*12-35}) scale(${1-i*.045})`}/>)}
 {repeat(13,i=><use key={i} href="#bouquet" transform={`translate(${i*36} ${148*Math.exp(-i*.38)-8+i%2*16}) rotate(${i*59}) scale(${1.26-i*.055})`}/>)}
 </svg>
}
function FlowerCart(){
 return <svg className="flowerCart" viewBox="0 0 430 435">
 <ellipse cx="209" cy="411" rx="190" ry="15" fill="#b66e51" opacity=".24"/>
 <g stroke="url(#brassH)" strokeWidth="9"><path d="M59 105V340M352 105V340"/></g>
 <path fill="#f6a8a1" stroke="#ad5b46" strokeWidth="3" d="M40 261H370V359H40Z"/>
 <path fill="#ffe0b7" stroke="#ae6335" strokeWidth="4" d="M29 255H382V273H29Z M44 342H370V358H44Z"/>
 <path fill="none" stroke="#fff2c6" strokeWidth="3" d="M117 282H299V334H117Z"/>
 {repeat(5,i=><use key={i} href="#rosette" color={i%2?'#fff0be':'#ce3764'} transform={'translate('+(144+i*32)+' 308) scale(.56)'}/>)}
 {[84,328].map(x=><g key={x} transform={'translate('+x+' 362)'}><g className="wheelRoll"><use href="#wheelH"/></g></g>)}
 {repeat(5,i=><g key={i} transform={`translate(${78+i*64} ${247-i%2*10})`}><path d="M-26 -48H26L17 6H-17Z" fill="url(#brassH)"/><use href="#bouquet" transform={'translate(0 -56) rotate('+i*75+') scale(.76)'}/></g>)}
 {repeat(8,i=><g key={i} transform={'translate('+(13+i*48)+' 0)'} fill={i%2?'#fff1d5':'url(#pinkH)'}>
 <path d={`M0 93L${60-i*15} 23H${93-i*15}L48 93V108Q24 146 0 108Z`} stroke="#b45751" strokeWidth="1"/>
 <path d="M0 93H48" stroke="#b26047" strokeWidth="2"/><circle cx="24" cy="126" r="4" fill="#d38c34"/></g>)}
 <path stroke="#c88547" strokeWidth="5" d="M70 22H340"/>
 <use href="#vineH" transform="translate(362 87) rotate(-9) scale(.84)"/>
 <use href="#bouquet" transform="translate(355 103) scale(.53)"/>
 </svg>
}
function Urli(){
 return <svg className="urli" viewBox="0 0 480 350">
 <ellipse cx="208" cy="320" rx="198" ry="17" fill="#95513b" opacity=".22"/>
 {repeat(3,k=><g key={k} transform={`translate(${[114,306,166][k]} ${[118,222,259][k]}) scale(${[.88,.92,1.13][k]})`}>
 <path d="M-116 0Q-97 72 0 62Q97 72 116 0Z" fill="url(#brassH)" stroke="#a25f30" strokeWidth="3"/>
 <ellipse rx="116" ry="27" fill="#995527" stroke="#ffdb84" strokeWidth="6"/>
 {repeat(44,i=><use key={i} href="#rosette" color={k===1?i%2?'#f38e21':'#ffce27':i%5?'#e33778':'#fffada'} transform={`translate(${Math.sin(i*2.4)*((i%9)*11)} ${Math.cos(i*2.4)*(i%7)*3-12}) scale(${.47+i%4*.05})`}/>)}
 <path d="M-108 12Q0 49 108 12" stroke="#ffe69e" strokeWidth="4" fill="none"/></g>)}
 </svg>
}
export default function Garden(){
 return <><Motifs/><div className="mist"/><div className="mist second"/>
 <svg className="terrace" viewBox="0 0 1650 140" preserveAspectRatio="xMidYMin slice">{repeat(15,i=><use key={i} href="#parapet" x={i*110} y="10"/>)}<path stroke="#fbdeac" strokeWidth="15" d="M0 8H1650"/></svg>
 <div className="tilesH"/>
 <Bough side="west"/><Bough side="east"/>
 <Urli/><FlowerCart/>
 {['west','east'].map(side=><svg key={side} className={'borderH '+side} viewBox="0 0 540 220">{repeat(11,i=><use key={i} href="#bouquet" transform={`translate(${i*47} ${85+Math.sqrt(i)*42+i%2*19}) rotate(${i*37}) scale(${1.45-i*.068})`}/>)}</svg>)}
 {repeat(3,i=><svg className={'butterfly b'+i} key={i} viewBox="-32 -25 64 50">{[-1,1].map(s=><g key={s} transform={'scale('+s+' 1)'}><g className="wingsH"><path fill={i===1?'#e45183':'#ffac21'} stroke="#743e48" strokeWidth="2" d="M0 0C22 -40 45 -15 18 1C37 23 6 24 0 0Z"/><path d="M2 0L21 -11M4 4L14 11" stroke="white" strokeWidth="2"/></g></g>)}<ellipse rx="2" ry="10" fill="#733541"/></svg>)}
 </>
}
