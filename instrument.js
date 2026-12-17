
// Cross sections show the contact orientation separately from the scale view.
function specimen(j,contact){
const line=(x,y,a,b)=>`<path d="M${x} ${y}L${a} ${b}" marker-start="url(#tip)" marker-end="url(#tip)" stroke="#d92240" fill="none" stroke-width="2"/>`;
let shape=['<circle cx="170" cy="108" r="73"/><circle cx="170" cy="108" r="46" fill="#f5f8fc"/>','<path d="M70 45H119V133H220V45H270V174H70Z"/>','<path d="M60 119H170V51H276V176H60Z"/>'][Math.max(0,j-1)];
const extensions=(d)=>`<path d="${d}" stroke="#a13549" stroke-width="1.3" stroke-dasharray="4 2" fill="none"/>`;
let svg=[
  extensions('M97 111V196M243 111V196')+line(97,192,243,192),
  contact?extensions('M124 112V196M216 112V196')+line(124,192,216,192):line(124,108,216,108),
  extensions('M225 45H305M220 133H305')+line(300,45,300,133),
  extensions('M166 51H24M57 119H24')+line(29,51,29,119)
][j];
let tools=[
  'M93 114V22H247V114',
  'M128 96V113M212 96V113',
  'M94 41H246M170 41V133',
  'M75 115H139V24M203 47H258M203 47V24'
][j];
if(contact&&j===3)svg+='<path d="M139 24H203" stroke="#14765f" fill="none" stroke-width="7"/>';
return `<svg viewBox="0 0 340 201" width="340" style="max-width:100%;display:block;margin:auto" role="img" aria-label="${['Outside diameter','Inside diameter','Pocket depth','Height difference between two ledges'][j]}">
<defs><marker id="tip" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto-start-reverse"><path d="M0 0L6 3L0 6Z" fill="#d92240"/></marker><pattern id="cut" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#bfd3e6"/><path d="M0 9L9 0" stroke="#98b2ca"/></pattern></defs>
<g fill="url(#cut)" stroke="#395675" stroke-width="2">${shape}</g>${contact?`<path d="${tools}" stroke="#14765f" stroke-width="7" fill="none"/>`:''}${svg}</svg>`
}
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const fmt=v=>(v/1000).toFixed(3);
function face(v,offset=0){
return `<circle r="108" fill="url(#rim)" stroke="#596575" stroke-width="2"/><circle r="106" stroke="#748191" fill="none" stroke-dasharray="1 2.6" stroke-width="3"/>
<circle r="101" fill="url(#glass)" stroke="#eeeee4" stroke-width="5"/>
<g transform="rotate(${offset*3.6})">${seq(100,i=>`<path transform="rotate(${i*3.6})" d="M0 -96v${i%5?10:i%10?14:17}" stroke="#1a2836" stroke-width="${i%5?1:1.6}"/>`)}
<g fill="#42627b" text-anchor="middle" font-size="10"><text y="41">SHOCK-PROOF</text></g></g>
<g transform="rotate(${(v%100)*3.6})">
  <path d="M-1.5 24L-2.1 -7L-1 -79H1L2.1 -7L1.5 24Z" fill="#152031" stroke="#fff" stroke-width=".65"/>
  <path d="M-3.3 -77L0 -96L3.3 -77Z" fill="#bd122d" stroke="#960922" stroke-width=".4"/>
</g>
<circle r="7" fill="url(#steel)" stroke="#303948" stroke-width="2"/><circle r="3" fill="#1e2632"/>
<g transform="rotate(${offset*3.6})" fill="#132233" stroke="#f6f7f1" stroke-width="3" paint-order="stroke" stroke-linejoin="round">
<text y="-32" font-size="10" text-anchor="middle" fill="#314f68" stroke-width="1.6">0.001″</text>
${seq(10,i=>`<text transform="rotate(${i*36})" y="-62" text-anchor="middle" font-size="16">${i*10}</text>`)}
</g>`
}
// Only label divisions already reached, so a partially exposed digit cannot suggest an extra tenth.
function inchMarks(v,left=-Infinity,detail=false){
  return seq(detail?Math.floor(v/100)+1:61,i=>116+15.6*i-left<(i%10?10:13)||(i>Math.floor(v/100)&&i<Math.floor(v/100)+3)?'':`<path d="M${116+15.6*i} 198v-${i%10?14:29}" stroke="#1e2d3c" stroke-width="${i%10?1:1.6}"/><text x="${114+15.6*i}" y="${i%10?181:184}" font-size="${i%10?11:16}" text-anchor="end" font-weight="${i%10?500:700}">${i%10||i/10}</text>`)
}
function edgeMark(x){
  return `<path d="M${x+1.75} 163v37" stroke="#c72338" stroke-width="1.5"/><path d="M${x} 201l-5 9h10Z" fill="#c72338"/>`
}
function scaleDetail(v){
  const x=116+v*.156;
  return `<svg viewBox="${x-180} 156 210 59" class="instrument scale-detail" role="img" aria-label="Enlarged inch scale and red reference edge" font-family="Arial,sans-serif" xmlns="http://www.w3.org/2000/svg">
    <rect x="84" y="164" width="1040" height="36" fill="#fffffb" stroke="#657381"/>
    <g fill="#172435">${inchMarks(v,x-180,true)}</g>
    <rect x="${x+.85}" y="159" width="37" height="41" fill="#c5d1dd"/>
    ${edgeMark(x)}
  </svg>`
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
<path d="M35 115L66 69V21L99 67V83H106V115Z" fill="${mark('inside')}"/>
<path d="M35 115H116V365L77 330L38 225Z" fill="${mark('outside')}"/><path d="M116 365L95 346V320L86 311V202H116" fill="url(#flat)"/>
<path d="M35 115H116V200H35Z" fill="url(#flat)"/><path d="M35 120H116" stroke="#fff"/>
</g>
<g fill="#202f3f">${seq(151,i=>`<path d="M${116+i*156/25.4} 119v${i%10?5:11}" stroke="#394453" stroke-width=".65"/>${i%10?'':`<text x="${119+i*156/25.4}" y="130" font-size="9">${i/10}</text>`}`)}
${inchMarks(v,close?x-196:-Infinity)}
<text x="1075" y="188" font-size="12">in</text><text x="1052" y="130" font-size="10">cm</text></g>
<g transform="translate(${x} 0)" stroke="#636f7e" stroke-width="1.2">
<path d="M-50 21L-84 64V78H-68L-57 115H12L-50 69Z" fill="${mark('inside')}"/>
<path d="M0 185V365L38 330L84 224V192Z" fill="${mark('outside')}"/>
<path d="M0 202H28V310L19 320V347L0 365Z" fill="url(#flat)"/>
<path d="M0 81H238V233H23L0 213Z" fill="url(#flat)"/>
<path d="M0 103H238M0 215H238" stroke="#9aa8b5"/>
<path d="M202 213h67v30h-67z" fill="url(#steel)"/><circle cx="265" cy="241" r="26" fill="${hi==='wheel'?'#ffba42':'url(#rim)'}"/>
${[[104,20],[192,230]].map(([a,b])=>`<g transform="translate(${a} ${b})"><rect x="7" y="0" width="15" height="${a===104?62:25}" fill="url(#flat)"/><g transform="translate(0 ${a===104?0:14})"><rect width="29" height="23" rx="3" fill="${hi===(a===104?'lock':'bezel')?'#ffba42':'url(#flat)'}"/><rect width="29" height="23" fill="url(#knurl)"/></g></g>`).join('')}
</g>
${beam?`<rect x="${x+6}" y="68" width="218" height="186" rx="12" fill="#33485c"/><text x="${cx}" y="165" text-anchor="middle" font-size="14" fill="#fff">Dial covered</text>`:`<g transform="translate(${cx} 154)">${face(v,offset)}</g>`}
${hi==='edge'||close?edgeMark(x):''}
${hi==='outside'?`<path stroke="#d65b00" stroke-width="6" d="M116 205v159M${x} 205v159"/>`:''}
${hi==='inside'?`<path stroke="#d65b00" stroke-width="6" d="M66 22v47M${x-50} 22v47"/>`:''}
${hero?`<g fill="#ff7882" stroke="#ff7882" stroke-width="2"><path d="M116 375v35m${v*.156} 0v-35M116 394H${x}"/><path d="M116 394l13 -5v10ZM${x} 394l-13 -5v10Z"/><rect x="${(116+x)/2-64}" y="376" width="128" height="38" rx="6" fill="#192d43" stroke="none"/><text text-anchor="middle" x="${(116+x)/2}" y="403" font-size="27" font-family="monospace" stroke="none" fill="white">${fmt(v)}″</text></g>`:''}`}
</svg>`
}

function partPicture(i){
  const descriptions=[
    'The large lower jaws touch the left and right sides of a blue block.',
    'The two small upper tips touch opposite walls inside a blue slot.',
    'The end of the bar rests on the rim. A thin rod reaches the bottom.',
    'Side view of the back of the tool. A flat face touches each ledge. A red arrow runs vertically between the ledges.',
    'The red edge of the slide is halfway between the small 6 and 7 after the large 1.',
    'The long red tip points straight down, half a turn from 0.',
    'The small screw above the dial is circled.',
    'The large round wheel under the bar to the right of the dial is circled.',
    'The small screw between the bottom of the dial and the large wheel is circled.'
  ];
  const v=1650,x=116+v*.156;
  const blue='fill="#c3dbef" stroke="#406180" stroke-width="2"';
  let drawing;
  if(i===3){
    // A side view separates the back contacts from the front reading edge.
    drawing=specimen(3,false).replace('</svg>',`
      <path d="M97 4H124V105H97ZM124 12H238V38H124Z" fill="#cad2db" stroke="#506076" stroke-width="1.6"/>
      <path d="M79 105H124V118H79ZM185 38H238V50H185Z" fill="#ffba42" stroke="#8b4100" stroke-width="1.5"/>
      <g fill="#142f4a" font-size="12" font-weight="600"><text x="80" y="141">Low ledge</text><text x="190" y="74">High ledge</text></g>
      </svg>`);
  }else if(i===4) drawing=scaleDetail(v);
  else if(i===5) drawing=instrument(v,'dial');
  else{
    const bounds=[[8,164,476,229],[0,-45,464,202],[984,42,502,270]][i]||[x-84,-32,461,359];
    const highlight=['outside','inside','depth','','','','lock','wheel','bezel'][i];
    let overlay='';
    if(i===0)overlay=`<rect x="117" y="241" width="${x-118}" height="69" ${blue}/>`;
    if(i===1)overlay=`<path d="M12 -27H${x+6}V59H${x-49}V0H65V59H12Z" ${blue}/>`;
    if(i===2)overlay=`<path d="M1139 75H1447V274H1139V194H${1138+v*.156}V139H1139Z" ${blue}/>`;
    if(i>=6){
      const [cx,cy,r]=[[118.5,31.5,25],[265,241,33],[206.5,255.5,24]][i-6];
      overlay=`<circle cx="${x+cx}" cy="${cy}" r="${r}" fill="none" stroke="#8d3900" stroke-width="3.5"/>`;
    }
    drawing=instrument(v,'full',0,highlight,false,bounds).replace('</svg>',overlay+'</svg>');
  }
  return '<div class="plate part-view">'+drawing.replace(/aria-label="[^"]*"/,'aria-label="'+descriptions[i]+'"')+'</div>';
}
