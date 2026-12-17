
// Cross sections show the contact orientation separately from the scale view.
function specimen(j,contact){
const line=(x,y,a,b)=>`<path d="M${x} ${y}L${a} ${b}" marker-start="url(#tip)" marker-end="url(#tip)" stroke="#d92240" fill="none" stroke-width="2"/>`;
let shape=['<circle cx="170" cy="108" r="73"/><circle cx="170" cy="108" r="46" fill="#f5f8fc"/>','<path d="M70 45H119V133H220V45H270V174H70Z"/>','<path d="M60 119H170V51H276V176H60Z"/>'][Math.max(0,j-1)];
let svg=[line(97,108,243,108),line(124,108,216,108),line(170,45,170,133),line(130,51,130,119)][j];
let tools=['M97 120V18H243V120','M124 92V108M216 92V108','M118 45H222M170 45V133','M80 119H158V51H217'][j];
return `<svg viewBox="0 0 340 201" width="320" style="max-width:100%;display:block;margin:auto" role="img" aria-label="Highlighted dimension on the part">
<defs><marker id="tip" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto-start-reverse"><path d="M0 0L6 3L0 6Z" fill="#d92240"/></marker><pattern id="cut" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#bfd3e6"/><path d="M0 9L9 0" stroke="#98b2ca"/></pattern></defs>
<g fill="url(#cut)" stroke="#395675" stroke-width="2">${shape}</g>${contact?`<path d="${tools}" stroke="#14765f" stroke-width="7" fill="none"/>`:''}${svg}</svg>`
}
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const fmt=v=>(v/1000).toFixed(3);
function face(v,offset=0){
return `<circle r="108" fill="url(#rim)" stroke="#596575" stroke-width="2"/><circle r="106" stroke="#748191" fill="none" stroke-dasharray="1 2.6" stroke-width="3"/>
<circle r="101" fill="url(#glass)" stroke="#eeeee4" stroke-width="5"/>
<g transform="rotate(${offset*3.6})">${seq(100,i=>`<path transform="rotate(${i*3.6})" d="M0 -96v${i%5?10:i%10?14:17}" stroke="#1a2836" stroke-width="${i%5?1:1.6}"/>`)}
${seq(10,i=>`<text transform="rotate(${i*36})" y="-65" text-anchor="middle" font-size="16" fill="#172132">${i*10}</text>`)}
<g fill="#24313b" text-anchor="middle"><text y="-33" font-size="12">↦↤ 0.001″</text><text y="35" fill="#376e94" font-size="11">NEW</text><text y="48" font-size="10" fill="#376e94">SHOCK-PROOF</text></g></g>
<path d="M-1.6 30 L-2.2 -8 L0 -96 L2.2 -8 L1.6 30 Z" transform="rotate(${(v%100)*3.6})" fill="#141822" stroke="#141822" stroke-width=".7"/><circle r="7" fill="url(#steel)" stroke="#303948" stroke-width="2"/><circle r="3" fill="#1e2632"/>`
}
function instrument(v,mode='full',offset=0,hi='',hero=false,bounds=null){
let x=116+v*.156,cx=x+119,dial=mode==='dial',beam=mode==='beam',close=mode==='zoom'||beam;
let box=bounds?bounds.join(' '):dial?'-120 -120 240 240':close?`${x-196} 21 475 263`:hero?'5 -5 1250 425':`0 0 ${Math.max(1245,1170+v*.156)} 406`;
let mark=k=>hi===k?'#ffba42':'url(#steel)';
return `<svg class="instrument ${dial?'dial':''} ${close?'closeup':''}" role="img" aria-label="Manual inch caliper, ${dial?'dial view':beam?'main scale':close?'reference edge and dial':'full tool'}" viewBox="${box}" xmlns="http://www.w3.org/2000/svg" font-family="Arial,sans-serif">
<defs>${[['steel','#7f8e9e #dae1e6 #f9fafc #c9d2da #a1aeb8 #e8edef #7c8a98'],['rim','#707e8a #fbfaf4 #b8c3c9 #fffef8 #929fa9'],['flat','#f4f6f7 #bbc5ce #f3f6f6 #b9c2ca'],['glass','#fffef7 #f5f6ef #e0e5e3']].map(([id,colors])=>{let c=colors.split(' ');return `<linearGradient id="${id}" x2="${id==='steel'?0:1}" y2="${id==='flat'?0:1}">${c.map((a,i)=>`<stop offset="${i/(c.length-1)}" stop-color="${a}"/>`).join('')}</linearGradient>`}).join('')}
<pattern id="knurl" width="4" height="6" patternUnits="userSpaceOnUse"><path d="M0 0v6" stroke="#3b4754" stroke-width="1.3"/></pattern></defs>
${dial?face(v,offset):`<g stroke="#657381" stroke-width="1">
<rect x="1100" y="171" width="${38+v*.156}" height="12" fill="${mark('depth')}"/>
<rect x="36" y="115" width="1102" height="85" rx="3" fill="url(#steel)"/>
<rect x="116" y="118" width="1015" height="15" fill="#d5dbe0"/>
<rect x="116" y="168" width="1015" height="31" fill="#f2f3ed"/>
<path d="M35 115L57 65L93 21L93 75L84 87V115Z" fill="${mark('inside')}"/>
<path d="M35 115H116V365L77 330L38 225Z" fill="${mark('outside')}"/><path d="M116 365L95 346V320L86 311V202H116" fill="url(#flat)"/>
<path d="M35 115H116V200H35Z" fill="url(#flat)"/><path d="M35 120H116" stroke="#fff"/>
</g>
<g fill="#202f3f">${seq(151,i=>`<path d="M${116+i*156/25.4} 119v${i%10?5:11}" stroke="#394453" stroke-width=".65"/>${i%10?'':`<text x="${119+i*156/25.4}" y="130" font-size="9">${i/10}</text>`}`)}
${seq(61,i=>i>Math.floor(v/100)&&i<Math.floor(v/100)+3?'':`<path d="M${116+15.6*i} 198v-${i%10?15:29}" stroke="#1e2d3c" stroke-width="${i%10?1:1.6}"/><text x="${114+15.6*i}" y="${i%10?181:185}" font-size="${i%10?11:18}" text-anchor="end" font-weight="${i%10?400:700}">${i%10||i/10}</text>`)}
<text x="1075" y="188" font-size="12">in</text><text x="1052" y="130" font-size="10">cm</text></g>
<g transform="translate(${x} 0)" stroke="#636f7e" stroke-width="1.2">
<path d="M-23 115V21L10 63L34 115Z" fill="${mark('inside')}"/>
<path d="M0 185V365L38 330L84 224V192Z" fill="${mark('outside')}"/>
<path d="M0 202H28V310L19 320V347L0 365Z" fill="url(#flat)"/>
<path d="M0 81H238V233H23L0 213Z" fill="url(#flat)"/>
<path d="M0 103H238M0 215H238" stroke="#9aa8b5"/>
<path d="M202 213h67v30h-67z" fill="url(#steel)"/><circle cx="265" cy="241" r="26" fill="url(#rim)"/>
${[[104,20],[192,230]].map(([a,b])=>`<g transform="translate(${a} ${b})"><rect x="7" y="0" width="15" height="${a===104?62:25}" fill="url(#flat)"/><g transform="translate(0 ${a===104?0:14})"><rect width="29" height="23" rx="3" fill="url(#flat)"/><rect width="29" height="23" fill="url(#knurl)"/></g></g>`).join('')}
</g>
${beam?`<rect x="${x+6}" y="68" width="218" height="186" rx="12" fill="#33485c"/><text x="${cx}" y="165" text-anchor="middle" font-size="14" fill="#fff">Dial covered</text>`:`<g transform="translate(${cx} 154)">${face(v,offset)}</g>`}
${hi==='edge'||close?`<path d="M${x} 163v40" stroke="#c72338" stroke-width="1.4"/><path d="M${x} 204l-5 9h10Z" fill="#c72338"/>`:''}
${hi==='step'?`<path stroke="#ffa322" stroke-width="6" d="M35 115v84M${x} 86v29"/>`:''}
${hero?`<g fill="#ff7882" stroke="#ff7882" stroke-width="2"><path d="M116 375v35m${v*.156} 0v-35M116 394H${x}"/><path d="M116 394l13 -5v10ZM${x} 394l-13 -5v10Z"/><rect x="${(116+x)/2-64}" y="376" width="128" height="38" rx="6" fill="#192d43" stroke="none"/><text text-anchor="middle" x="${(116+x)/2}" y="403" font-size="27" font-family="monospace" stroke="none" fill="white">${fmt(v)}″</text></g>`:''}`}
</svg>`
}
