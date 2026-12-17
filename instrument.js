
// Cross sections show the contact orientation separately from the scale view.
function specimen(j,contact){
if(j===3)return stepContact();
const line=(x,y,a,b)=>`<path d="M${x} ${y}L${a} ${b}" marker-start="url(#tip)" marker-end="url(#tip)" stroke="#d92240" fill="none" stroke-width="2"/>`;
let shape=['<circle cx="170" cy="108" r="73"/><circle cx="170" cy="108" r="46" fill="#f5f8fc"/>','<path d="M70 38H150V148H190V38H270V179H70Z"/>','<path d="M60 119H170V51H276V176H60Z"/>'][Math.max(0,j-1)];
const extensions=(d)=>`<path d="${d}" stroke="#a13549" stroke-width="1.3" stroke-dasharray="4 2" fill="none"/>`;
let svg=[
  extensions('M97 111V196M243 111V196')+line(97,192,243,192),
  contact?extensions('M124 112V196M216 112V196')+line(124,192,216,192):line(124,108,216,108),
  extensions('M272 38H305M191 148H305')+line(300,38,300,148),
  extensions('M166 51H24M57 119H24')+line(29,51,29,119)
][j];
let tools=[
  'M93 114V22H247V114',
  'M128 96V113M212 96V113',
  'M105 34H235M170 34V148',
  'M75 115H139V24M203 47H258M203 47V24'
][j];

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
  if(i===3) drawing=stepContact();
  else if(i===4) drawing=scaleDetail(v);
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

// Dimension drawings show the target on the workpiece without naming the tool to use.
function workpiece(kind,q={}){
 const ink='#2b4e6d', face='#b6d3e9', top='#e0f0fc', side='#799fc0', red='#bf1938';
 const path=(d,fill,stroke=ink,w=1.8)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
 const circle=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${ink}" stroke-width="1.8"/>`;
 const label=(x,y,t)=>`<text x="${x}" y="${y}" fill="#193852" text-anchor="middle" font-size="14" font-weight="600">${t}</text>`;
 const guide=d=>`<path d="${d}" fill="none" stroke="#9e4356" stroke-width="1.35" stroke-dasharray="4 3"/>`;
 function dim(x1,y1,x2,y2){
   const len=Math.hypot(x2-x1,y2-y1);
   return `<g transform="translate(${x1} ${y1}) rotate(${Math.atan2(y2-y1,x2-x1)*180/Math.PI})" fill="${red}">
    <path d="M1 0H${len-1}" stroke="white" stroke-width="5"/>
    <path d="M1 0H${len-1}" stroke="${red}" stroke-width="2.7"/>
    <path d="M0 0L11 -5V5Z M${len} 0l-11 -5v10Z"/></g>`;
 }
 const plate=(body,description)=>`<div class="plate workpiece"><svg viewBox="0 0 360 216" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${description}" font-family="Arial,sans-serif">${body}</svg></div>`;
 const block=(wood=false)=>path('M78 81L126 45H292L244 81Z',wood?'#f7e3bd':top)
   +path('M244 81L292 45V130L244 166Z',wood?'#c69359':side)
   +path('M78 81H244V166H78Z',wood?'#e9be86':face)
   +(wood?path('M87 99Q114 109 155 99T235 99M87 145Q135 135 183 145T235 145M107 125Q158 104 200 125Q148 136 107 125Z','none','#b5824c',1.25):'');
 const width=()=>guide('M78 170V198M244 170V198')+dim(78,191,244,191);
 const section=d=>'<defs><pattern id="section" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#c8dff1"/><path d="M0 8L8 0" stroke="#93b5d0"/></pattern></defs>'+path(d,'url(#section)');
 const ring=(r,h)=>circle(180,108,r,face)+circle(180,108,h,'#fff')+dim(180-h,108,180+h,108);
 const depth=(left,right,y,bottom)=>guide(`M${left+3} ${y}H313M${right+3} ${bottom}H313`)+dim(305,y,305,bottom);
 switch(kind){
 case 'wood':{
   const rings=[20,35,51].map(r=>`<ellipse cx="180" cy="93" rx="${r}" ry="${r*.93}" fill="none" stroke="#bc8950" stroke-width="1.3"/>`).join('');
   return plate(circle(180,93,71,'#edc38a')+rings+guide('M109 97V200M251 97V200')+dim(109,190,251,190),
     'End view of a solid wooden dowel. The red arrow spans the full circle from one side to the other.');
 }
 case 'box':return plate(block()+path('M161 81L209 45M161 81V112','none','#6489a6',1.4)+width(),'The arrow spans the full width of the box from its left side to its right side.');
 case 'metal':return plate(block()+circle(161,123,23,'#fff')+width(),'The arrow spans the two outer edges of a metal plate with a hole.');
 case 'hole':return plate(path('M55 33H305V183H55Z',face)+circle(180,108,53,'white')+dim(127,108,233,108),'The arrow goes across the center of the round opening in a plate.');
 case 'pipe':return plate(ring(86,60),'End view of a pipe. The arrow spans the opening through its center and stops at the inside walls.');
 case 'washer':return plate(ring(83,33),'A flat washer. The arrow spans only the hole at its center.');
 case 'rod':return plate(circle(180,95,74,face)+guide('M106 99V198M254 99V198')+dim(106,190,254,190),'End view of a solid round rod. The arrow spans its full diameter.');
 case 'slot':return plate(path('M37 41H323V175H37Z',face)+path('M97 76H263A32 32 0 0 1 263 140H97A32 32 0 0 1 97 76Z','#fff')+dim(180,76,180,140),'Top view of a slot. The short arrow runs from one straight inner wall to the other.');
 case 'well':case 'pocket':case 'cup':{
   const cup=kind==='cup', wide=kind==='pocket';
   const l=cup?99:wide?149:151, r=342-l, y=cup?23:36, bottom=cup?169:wide?156:148;
   const outer=cup?84:49, right=342-outer;
   const shape=section(`M${outer} ${y}H${l}V${bottom}H${r}V${y}H${right}V187H${outer}Z`);
   return plate(shape+depth(right,r,y,bottom),
     'Cutaway view of a '+(cup?'cup':wide?'narrow pocket':'hole')+'. The arrow starts level with the rim and ends at the inside floor.');
 }
 case 'step':case 'lowStep':case 'tallStep':{
   // The two witness lines start on the back edges of the two horizontal ledges.
   const y=kind==='tallStep'?25:kind==='lowStep'?69:36, mid=kind==='lowStep'?170:135;
   const body=path(`M43 ${y+32}H${mid}V149H244V189H43Z`,face)
    +path(`M43 ${y+32}L87 ${y}H${mid+44}L${mid} ${y+32}Z`,top)
    +path(`M${mid} ${y+32}L${mid+44} ${y}V117L${mid} 149Z`,side)
    +path(`M${mid} 149L${mid+44} 117H288L244 149Z`,top)
    +path('M244 149L288 117V157L244 189Z',side);
   return plate(body+depth(mid+44,288,y,117),'A block with a high flat ledge on the left and a low flat ledge on the right. The vertical arrow spans only the difference between their heights.');
 }
 case 'block':return plate(block()+width(),'The arrow runs between the two outside faces of a block.');
 case 'gap':return plate(path('M40 27H320V100H303V55H67V100H40Z',face)
   +path('M67 74L94 104V125H259V104L276 74V151H67Z','#e8b256')
   +path('M57 151H296V183H57Z','#bccddd'),'Only the left measuring tip touches the wall. The right tip is still short of the other wall.');
 case 'rock':return plate(section('M42 68H125V173H235V68H318V197H42Z')+
   '<g transform="rotate(-9 79 68)">'+path('M79 50H274V68H79Z','#becddc')+path('M169 68H179V188.6H169Z','#ffb64a')+'</g>',
   'The end of the bar is tilted on the rim. One corner rests on the left side and the right end is lifted.');
 case 'same':return plate(path('M28 148H126V81H333V192H28Z',face)+path('M144 19H168V69H144ZM168 27H306V69H281V45H168Z','#becddc')+
   path('M139 69H178V81H139ZM266 69H310V81H266Z','#ffb64a'),
   'Both orange contact faces rest on the upper ledge. The lower ledge is empty.');
 case 'tilt':{
   const jaws=path('M38 21H322V52H38Z','#dbe3ec')+path('M48 21H83V193L48 152ZM277 21H312V152L277 193Z','#9baec0');
   return plate(jaws+path('M83 99L260 65L277 154L100 188Z',face)+circle(83,99,4,'#ffba42')+circle(277,154,4,'#ffba42'),'A block sits at an angle between parallel jaws. Only opposite corners touch the jaws.');
 }
 case 'wall':{
   const outside=q.inside+2*q.a, r=73*q.inside/outside;
   return plate(circle(180,125,73,face)+circle(180,125,r,'white')+
    guide('M107 119V27M253 119V27')+dim(107,34,253,34)+label(180,21,fmt(outside)+' in')+
    dim(180-r,125,180+r,125)+label(180,113,fmt(q.inside)+' in'),
    'Pipe viewed from the end. The longer dimension includes both walls. The shorter one spans only the opening.');
 }
 case 'peg':{
   const r=51*q.hole/q.peg;
   return plate(circle(88,95,51,side)+path('M194 29H342V161H194Z',face)+circle(268,95,r,'white')
    +dim(37,95,139,95)+dim(268-r,95,268+r,95)+label(88,187,'Peg · '+fmt(q.peg)+' in')+label(268,187,'Hole · '+fmt(q.hole)+' in'),
   'End views of the solid peg and the hole. The arrows show the two diameters given in the question.');
 }
 case 'fit':return plate(block()+width()+label(161,26,'Target  1.250 ± 0.005 in')+label(161,132,'Measured  '+fmt(q.v)+' in'),'A block with its target and measured widths shown in inches.');
 }
}

// Match the object to the prompt, including retries and saved questions.
function questionPicture(q){
 const i=q.idx;
 if(q.k==='surface'){
   if(i%4===3)return '<div class="plate workpiece">'+stepContact([98,118,83][Math.floor(i/4)])+'</div>';
   return workpiece(['wood','pipe','well',null,'rod','slot','pocket',null,'box','washer','cup'][i]);
 }
 if(q.k==='part'){
   if(q.describe && i>=1 && i<=3)return workpiece(['','gap','rock','same'][i]);
   return partPicture(i)
 }
 if(q.k==='fit')return workpiece(q.calc?'wall':q.peg?'peg':'fit',q);
 if(q.k!=='use')return '';
 const tool=(v,mode='zoom',offset=0)=>'<div class="plate part-view">'+instrument(v,mode,offset)+'</div>';
 if(q.clip!=null){
   if(i>=2&&i<=5)return workpiece(['metal',q.variant?'pipe':'hole','well','step'][i-2]);
   if(i===1)return tool(q.variant?1250:1650);
   if(i===7)return tool(0,'zoom',q.variant?0:6);
   if(i===8)return '<div class="plate part-view">'+instrument(1650,'full',0,'',false,[4,-8,690,396])+'</div>';
   return ''
 }
 
 if(i===3&&q.variant)return workpiece('step');
 if(i===4)return workpiece('block');
 if(i===7)return '<div class="plate part-view">'+scaleDetail(1491)+'</div>';
 if(i===8||(i===10&&!q.variant))return tool(0,'zoom',q.variant?0:6);
 if(i===11)return workpiece('tilt');
 if(i===12)return tool(q.variant?1000:999);
 if(i===13)return tool(q.variant?700:1700);
 if(i===14)return workpiece(q.variant?'rock':'well');
 return ''
}

// Back of the caliper, viewed from the side. Both contact edges sit on the workpiece.
function stepContact(high=98){
 const low=161;
 return `<svg class="step-contact" viewBox="0 0 360 218" role="img" aria-label="Back of the caliper. Two short orange edges touch different ledges. The red arrow runs from the low ledge to the high ledge." xmlns="http://www.w3.org/2000/svg">
 <defs>
 <linearGradient id="barMetal"><stop stop-color="#93a5b6"/><stop offset=".45" stop-color="#f9fbfc"/><stop offset="1" stop-color="#abbaca"/></linearGradient>
 <linearGradient id="carriage" x2="0" y2="1"><stop stop-color="#e9eef3"/><stop offset=".55" stop-color="#acbdcc"/><stop offset="1" stop-color="#f1f4f7"/></linearGradient>
 </defs>
 <path d="M65 ${low}H176V${high}H319V202H65Z" fill="#bbd7ee" stroke="#294b68" stroke-width="2" stroke-linejoin="round"/>
 <path d="M36 ${high}H174M36 ${low}H64" stroke="#963852" stroke-width="1.4" stroke-dasharray="4 3"/>
 <g fill="url(#barMetal)" stroke="#42586c" stroke-width="1.7" stroke-linejoin="round">
 <path d="M129 0V${low-5}H170V0"/>
 <path d="M138 0V${low-7}M161 0V${low-7}" stroke-width="1" stroke="#849bad" fill="none"/>
 <path d="M129 130H82L47 138L91 155H129Z" fill="url(#carriage)"/>
 <path d="M129 130H52V137H129Z" fill="#eaf1f6"/>
 <g transform="translate(0 ${high})">
 <path d="M127 -36H89L50 -4H127Z" fill="url(#carriage)"/>
 <path d="M50 -11H124V-4H50Z" fill="#f2f7fb"/>
 <path d="M119 -68H208V-5H119Z" fill="url(#carriage)"/>
 <rect x="127" y="-60" width="69" height="44" rx="2" fill="#d1dce5"/>
 <path d="M136 -60V-16M157 -60V-16M176 -60V-16M127 -50H196M127 -41H196M127 -32H196M127 -23H196" fill="none" stroke-width=".8" stroke="#8194a9"/>
 <path d="M208 -49H218V-38H208Z"/><rect x="218" y="-56" width="12" height="25" rx="2"/>
 <path d="M220 -51H229M220 -47H229M220 -43H229M220 -39H229M220 -35H229" stroke-width="1"/>
 <path d="M208 -29L242 -18L254 -5H208Z"/>
 </g></g>
 <g fill="#ffb448" stroke="#954708" stroke-width="1.4"><path d="M125 ${low-6}H170V${low}H125Z"/><path d="M178 ${high-6}H254V${high}H178Z"/></g>
 <path d="M38 ${high+4}V${low-4}" stroke="#bf1938" stroke-width="2.5"/>
 <path d="M38 ${high}l-5 11h10ZM38 ${low}l-5 -11h10Z" fill="#bf1938"/>
 </svg>`
}
