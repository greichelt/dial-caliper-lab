const $=id=>document.getElementById(id), app=$('app'),pop=$('pop');
const paths={
video:'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2M10 8l6 4-6 4Z',
tool:'M3 6h18v3H3M4 3v15l3-3V9M13 3v16l-3-3V9M17 6v3',
dial:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 5v1M5 12h1M18 12h1M12 12l4-5M12 18v1',
scale:'M2 7h20v10H2ZM6 7v5M10 7v3M14 7v5M18 7v3',
move:'M3 7h4m4 0h10M3 17h10m4 0h4M7 4h4v6H7ZM13 14h4v6h-4Z',
search:'M18 10a8 8 0 1 0-16 0 8 8 0 1 0 16 0M16 16l6 6M10 6v5m0 3v.1',
cube:'M12 2l10 5v10l-10 5-10-5V7ZM2 7l10 5 10-5M12 12v10',
award:'M19 9A7 7 0 1 0 5 9a7 7 0 1 0 14 0M8 15L7 22l5-3 5 3-1-7M9 9l2 2 4-4',
lock:'M5 10h14v11H5ZM8 10V7a4 4 0 1 1 8 0v3M12 15v2',check:'M4 13l5 5L20 6',
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
time:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
play:'M6 4l13 8-13 8Z',zoom:'M18 10a8 8 0 1 0-16 0 8 8 0 1 0 16 0M16 16l6 6M10 6v8M6 10h8'}
function icon(k,w=21){return `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`}
const btn=(label,fn,c='primary')=>`<button type="button" class="${c}" onclick="${fn}">${label}</button>`;
const bar=p=>`<div class="track"><div style="width:${p}%"></div></div>`;
const KEY='ied-caliper-v1';let s={level:0},mode='home',view=0,unit=0,zoom=true,pos=0,sel='',tip='',good=false,drag=false,stage=0,feedback='',scratch=0;
try{s=JSON.parse(localStorage.getItem(KEY))||s}catch{}
function save(){try{localStorage.setItem(KEY,JSON.stringify(s))}catch{$('storage').textContent='Storage unavailable. Keep this page open.'}}
function nav(m){mode=m;$('overview').className=m==='free'?'':'active';$('sandbox').className=m==='free'?'active':'';$('help').innerHTML=icon('book')+'<span>Reference</span>';$('help').hidden=!!(s.run?.exam);$('sandbox').disabled=!!s.run?.exam;scrollTo(0,0)}
function modal(html){pop.innerHTML='<div class="right">'+btn('Close','pop.close()','plain')+'</div>'+html;pop.showModal()}
function guide(){if(!s.run?.exam)modal(`<h2>Quick reference</h2><div class="plate">${instrument(1437,'zoom')}</div><h3>1.400 + 0.037 = 1.437 in</h3><p>Use the lower inch scale. The red edge is past 1 inch and 4 tenths. The pointer adds 37 thousandths.</p>${surfaces.map((a,i)=>'<p><b>'+a+'</b> · '+notes[i]+'</p>').join('')}<p>Clean the jaws, close gently, check zero and keep the tool square.</p>`)}
function reset(){modal('<h2>Clear this browser’s progress?</h2><p>Save your certificate first. This removes all completed levels and the current attempt.</p>'+btn('Clear progress','s={level:0};save();pop.close();home()'))}
function home(){
nav('home');let l=s.level,r=s.run,done=l===8,progress=l+(r&&!r.review?r.i/r.list.length:0);
app.innerHTML=`<section class="hero"><div class="lead"><div class="eyebrow"><i></i> IED &nbsp;/&nbsp; Precision measurement</div>
<h1>Dial Caliper Lab</h1><p>Learn to read a manual dial caliper to the nearest thousandth of an inch.</p>
<div class="meta">${icon('time',17)} About 60 min <em></em> 8 levels <em></em> ${icon('award',18)} Certificate</div>
${btn(done?'View certificate':r?'Resume '+(r.review?'review':'level '+(l+1)):s.failed?'Review results':l?'Start level '+(l+1):'Start training','openLevel('+l+')')}</div>
<div class="art">${instrument(1437,'full',0,'',true)}</div></section>
<div class="titleRow"><h2>Training path</h2><div class="progress">${l} of 8 complete ${bar(progress/8*100)}</div></div>
<div class="cards">${levels.map(([title,sub,t,k],i)=>`<button class="card ${i===l?'current':''}" onclick="openLevel(${i})" ${i>l||s.run?.exam&&i!==l?'disabled':''}><span class="tile">${icon(k,28)}</span><span><span class="tag">Level ${i+1} &nbsp; · &nbsp; ${t} min</span><strong>${title}</strong><span class="desc">${sub}</span></span><span class="status">${i<l?icon('check'):i===l?icon('play'):icon('lock',18)}</span></button>`).join('')}</div>
<div class="endrow">${btn('Open practice lab','free()','plain')}${btn('Reset progress','reset()','plain')}</div>`
}
function openLevel(i){
if(i>s.level||s.run?.exam&&i!==7)return;
if(i===8)return certificate();
if(i===s.level&&s.run)return resume();
if(i===7&&s.failed)return results();
intro(i)}
function levelHeader(i,sub){return `<div class="endrow"><button class="plain" onclick="home()">Training path</button><span class="tag">Level ${i+1} / 8 &nbsp; · &nbsp; ${sub}</span></div>`}
function intro(i){
nav('intro');view=i;unit=0;zoom=true;pos=[0,1437,27,1437,1437,1099,0,0][i];
let [title,why,how]=lessons[i],video=videos[i],replay=i<s.level;
app.innerHTML=levelHeader(i,levels[i][2]+' min')+`<section class="panel"><div class="split"><div><div class="tag red">${video?'Watch & explore':i===7?'Final check':'Explore'}</div><h2>${title}</h2><p>${why}</p><p>${how}</p>
${i===7?'<p>Your score and progress stay on this browser. Add your name only when you download the certificate.</p>':''}
<div class="actions">${replay?btn('Back to training','home()','secondary'):s.run?btn('Resume questions','resume()'):btn(i===7?'Begin exam':'Start questions','start('+i+')')}</div></div>
<div>${video?`<div id="movie" class="movie">${icon('video',48)}<h3>${video[1]}</h3><span>${video[2]}</span>${btn('Play video','watch('+i+')','light')}</div><p class="small">Playing loads YouTube. <a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${video[0]}">Open on YouTube</a></p>`:
i===1?`<div id="explore"></div>`:i===6?`<div class="plate">${specimen(2,true)}</div><p>Keep the beam end flat on the rim. Extend the rod until it touches the floor of the pocket.</p>`:i===7?`<div class="movie">${icon('award',65)}<h3>14 / 15 to pass</h3>All 8 full readings must be correct.</div>`:`<div id="machine"></div><div id="answer"></div>`}</div></div></section>`;
if(i===1)explore(0);if([2,4,5].includes(i))live()
}
function watch(i){if(location.protocol==='file:'){window.open('https://www.youtube.com/watch?v='+videos[i][0],'_blank','noopener');return}$('movie').innerHTML=`<iframe title="${videos[i][1]}" allowfullscreen allow="autoplay; encrypted-media; fullscreen" src="https://www.youtube-nocookie.com/embed/${videos[i][0]}?autoplay=1&rel=0"></iframe>`}
function explore(j){$('explore').innerHTML=`<div class="plate">${instrument(1770,'full',0,keys[j],false,j===2?null:[0,0,705,392])}</div><div class="actions">${surfaces.map((x,i)=>btn(x,'explore('+i+')',i===j?'dark':'secondary')).join('')}</div><p>${notes[j]}</p>${j===3?'<div class="step-demo">'+specimen(3,true)+'<span>Each green face touches one ledge. The red arrow shows the step height.</span></div>':''}`}
function free(){if(s.run?.exam)return;nav('free');pos=1437;zoom=false;unit=0;scratch=0;app.innerHTML=`<div class="endrow"><h2>Practice lab</h2>${btn('Back to training','home()','secondary')}</div><section class="panel"><p>Drag the moving jaw, use the slider or fine-tune with the buttons. Try crossing a whole inch.</p><div id="machine"></div><div id="answer"></div><div class="actions">${btn('Challenge me','challenge()','dark')}${btn('Show breakdown','scratch=0;live()','secondary')}${btn('Close jaws','change(0)','secondary')}</div></section>`;live()}
function challenge(){scratch=val();change(0)}
function controls(lo,hi,stepLabel){
return `<div class="controls">${btn('−1','change(pos-1)','secondary')}<input type="range" aria-label="${stepLabel}" min="${lo}" max="${hi}" step="1" value="${pos}" oninput="change(+this.value)" id="slider">${btn('+1','change(pos+1)','secondary')}</div><div class="small center">${stepLabel} · Each step moves one tick</div>`}
function breakdown(v){return `<div class="sum">${fmt(Math.floor(v/1000)*1000)} + ${fmt(Math.floor(v%1000/100)*100)} + ${fmt(v%100)} = <b>${fmt(v)} in</b></div>`}
function change(n){let el=$('slider');if(!el)return;el.value=n;pos=+el.value;draw()}
function draw(){
const q=mode==='quiz'?current():null, dial=q?q.m==='dial':mode==='intro'&&view===2, z=q?.t==='zero',fixed=q&&!['zero','set'].includes(q.t);
let v=z?0:fixed?q.v:pos, beam=q?.m==='beam';
let m=dial?'dial':beam?'beam':zoom?'zoom':'full';
if(zoom==='detail'){
  $('drawing').innerHTML=(beam?'':instrument(v,'dial',z?pos:0))+(z?'':scaleDetail(v));
}else{
  $('drawing').innerHTML=instrument(v,m,z?pos:0,tip?'edge':'');
}
if(!q)$('answer').innerHTML=scratch?`<div class="sum">Set the jaws to ${fmt(scratch)} in. ${scratch===pos?'✓ Correct!':''}</div>`:dial?`<div class="sum">${v} ticks = ${fmt(v)} in</div>`:breakdown(v)
}
function live(){let q=mode==='quiz'?current():null,z=q?.t==='zero',dial=q?q.m==='dial':mode==='intro'&&view===2,can=!q||['set','zero'].includes(q.t);
const beam=q?.m==='beam';
const modes=beam?[[true,'Tool view'],['detail','Enlarge scale']]:[[false,'Full tool'],[true,'Close-up'],['detail',z?'Enlarge dial':'Magnify']];
const views=dial?'':`<div class="view-choices" role="group" aria-label="Caliper view">${modes.map(([v,name])=>`<button type="button" aria-pressed="${v===zoom}" onclick="zoom=${v==='detail'?"'detail'":v};live()">${name}</button>`).join('')}</div>`;
$('machine').innerHTML=`<div class="plate">${views}<div id="drawing" class="${can?'grab':''} ${zoom==='detail'?'details':''}"></div></div>${can?controls(z?-25:0,z?25:dial?99:6000,z?'Rotate bezel':dial?'Rotate pointer':'Move jaws'):''}`;
draw();if(!can)return;
let el=$('drawing'),x0,p0,ratio;
el.onpointerdown=e=>{if(e.button!==0)return;el.setPointerCapture(e.pointerId);x0=e.clientX;p0=pos;let svg=el.querySelector('.scale-detail')||el.querySelector('svg');ratio=svg.viewBox.baseVal.width/svg.getBoundingClientRect().width/.156;drag=true;if(dial)el.onpointermove(e)};
el.onpointermove=e=>{if(!drag||!el.hasPointerCapture(e.pointerId))return;if(dial){let b=el.getBoundingClientRect();change((100+Math.round(Math.atan2(e.clientX-b.left-b.width/2,b.top+b.height/2-e.clientY)*50/Math.PI))%100)}else change(p0+Math.round((e.clientX-x0)*(z?.22:ratio)))};
el.onlostpointercapture=()=>drag=false
}
function start(l){if(s.run)return resume();s.run={list:build(l),i:0,miss:[],exam:l===7};delete s.failed;save();resume()}
function current(){return s.run.list[s.run.i]}
function resume(){
nav('quiz');let r=s.run,q=current();sel='';tip='';good=false;stage=r.stage||0;feedback='';zoom=q.m==='beam'?'detail':true;pos=q.start??(q.a===0?7:0);r.tries=r.tries||0;
if(r.tries&&!r.exam)tip=hint(q,null,r.tries);
renderQ()
}
// Place labels and leader tips in the same coordinate system as the tool.
// Keep A–H in the same order as parts[] so existing attempts still work.
function pins(){
  const v=1420, slide=116+v*.156;
  const bounds=[-130,-118,1530,536];
  const [left,topY,w,h]=bounds;
  // A and B each point to a pair of jaws. Both D controls choose the same pair.
  const markers=[
    [0,205,345,[[118,302],[slide-2,302]]],
    [1,202,-50,[[94,43],[slide-24,43]]],
    [2,1257,55,[[1257,169]]],
    [3,-59,155,[[33,155]]],
    [3,218,61,[[slide-2,98]]],
    [4,226,246,[[slide-2,199]]],
    [5,640,-34,[[slide+192,76]]],
    [6,slide+118.5,-54,[[slide+118.5,18]]],
    [7,730,337,[[slide+287,258]]]
  ];
  const leaders=markers.map(([i,x,y,targets])=>{
    const arrows=targets.map(([tx,ty])=>{
      const length=Math.hypot(x-tx,y-ty), angle=Math.atan2(ty-y,tx-x)*180/Math.PI;
      return `<g transform="translate(${tx} ${ty}) rotate(${angle})">
        <path d="M-${length} 0H-12" fill="none" stroke="currentColor" stroke-width="3.5"/>
        <path d="M0 0L-18 -7V7Z" fill="currentColor"/></g>`;
    }).join('');
    return `<g class="leader ${sel===parts[i]?'picked':''}">${arrows}</g>`;
  }).join('');
  const buttons=markers.map(([i,x,y])=>{
    const letter='ABCDEFGH'[i], active=sel===parts[i];
    const label=letter+(i===3?(x<0?' (left)':' (right)'):'');
    return `<button type="button" class="pin ${active?'chosen':''}" data-part="${i}" style="left:${100*(x-left)/w}%;top:${100*(y-topY)/h}%" onclick="choose(${i})" aria-label="Marker ${label}" aria-pressed="${active}" ${good?'disabled':''}>${letter}</button>`;
  }).join('');
  return `<div class="plate pins">${instrument(v,'full',0,'',false,bounds)}
    <svg class="leaders" aria-hidden="true" viewBox="${bounds.join(' ')}">${leaders}</svg>${buttons}</div>`;
}
function selectionText(){
  if(!sel)return 'Choose one letter. Matching letters select both surfaces together.';
  const i=parts.indexOf(sel);
  return 'Marker '+'ABCDEFGH'[i]+' selected'+([0,1,3].includes(i)?' · Both surfaces selected':'');
}
function renderQ(){
let r=s.run,q=current(),inspect=q.t==='inspect',pickSurface=inspect&&stage===0,number=q.t==='number'||inspect&&stage===2, machine=number&&q.v!=null||q.t==='set'||q.t==='zero', options=pickSurface?surfaces:q.o;
// Update wording for attempts saved before the paired labels were introduced.
if(q.t==='part'&&q.idx===3){
  q.p=q.follow?'Which pair of faces rests on the two ledges of a stepped part?':'Which letter marks the two step faces?';
  q.h=notes[3];
}
if(q.k==='surface'&&q.idx%4===3){q.p=jobs[q.idx][0];q.h=notes[3]}
if(q.t==='inspect'&&q.j===3)q.h=notes[3];
if(q.t==='inspect'&&q.j===1)q.p='Measure the inside diameter of this pipe.';
let visual=inspect&&stage<2?'<div class="plate">'+specimen(q.j,false)+'</div>':q.t==='part'?pins():machine?'<div id="machine"></div>':'';
let guided=!r.exam&&r.tries>=3&&number&&['read','edge'].includes(q.k)&&!good;
app.innerHTML=levelHeader(s.level,r.review?'Targeted practice':r.exam?'Exam':'Practice')+`
<section class="panel quiz"><div class="endrow"><span class="tag red">${r.review?'Review':r.exam?'Exam':skills[q.k]}</span><b>Question ${r.i+1} of ${r.list.length}</b></div>${bar((r.i+(good?1:0))/r.list.length*100)}
<h2>${q.p}</h2>${inspect?'<p>'+['Select the measuring surfaces for the red dimension.','Position the tool on the highlighted dimension.','Read the dial and main scale for this part.'][stage]+'</p>':''}
<div class="${visual&&q.t!=='part'?'split visual':''}"><div>${visual}</div>
<form id="response" autocomplete="off"><fieldset ${good?'disabled':''}>
${options?`<div class="choices">${options.map((o,i)=>`<label><input type="radio" name="option" value="${i}" ${sel===o?'checked':''} required><span>${o}</span></label>`).join('')}</div>`:''}
${q.t==='part'?'<p id="selection" aria-live="polite" class="center">'+selectionText()+'</p>':''}
${inspect&&stage===1?'<div class="choices">'+['Close around the outside','Open against the inner walls','Rest on the rim and extend down','Place one step face on each ledge'].map((x,i)=>`<label><input type="radio" name="position" value="${i}" required>${x}</label>`).join('')+'</div>':''}
${number?`${inspect?'<div class="contact">'+specimen(q.j,true)+'</div>':''}${guided?'<p>Enter each part in inches, then add.</p>'+['Whole inches','Tenths only','Dial only'].map((x,i)=>`<label class="field">${x}<input required inputmode="decimal" id="g${i}" placeholder="0.000"></label>`).join(''):''}<label class="field">${q.m==='dial'?'Dial value':q.m==='beam'?'Scale value':'Measurement'} (in)<input id="num" inputmode="decimal" required placeholder="0.000" maxlength="12" value="${good?fmt(q.a):''}"></label>`:''}
${q.t==='set'||q.t==='zero'?'<p>Use the slider for large moves and the buttons for a single tick.</p>':''}
</fieldset>
<div role="status" id="msg" aria-live="polite">${good?'<div class="ok"><b>Correct.</b> '+feedback+'</div>':tip?'<div class="hint">'+tip+'</div>':''}</div>
<div class="actions">${good?btn(r.i===r.list.length-1?'Finish practice':'Continue','advance()'):`<button type="submit" class="primary">${inspect&&stage<2?'Next step':r.exam?'Submit answer':'Check answer'}</button>${r.exam?'':btn('Hint','showHint()','secondary')}`}</div>
</form></div></section>${r.exam?'':btn('Replay lesson','intro('+s.level+')','plain')}`;
if(machine){live();if(good&&$('slider'))$('machine').inert=true}
$('response').onsubmit=e=>{e.preventDefault();submitQ()};if(good)$('response').querySelector('button').focus({preventScroll:true})
}
function choose(i){
  if(good)return;
  sel=parts[i];
  const pins=document.querySelectorAll('.pins .pin'), lines=document.querySelectorAll('.pins .leader');
  pins.forEach((pin,k)=>{
    const active=Number(pin.dataset.part)===i;
    pin.classList.toggle('chosen',active);
    pin.setAttribute('aria-pressed',String(active));
    lines[k].classList.toggle('picked',active);
  });
  $('selection').textContent=selectionText();
}
function parseIn(str){return /^(?:\d+(?:\.\d{0,3})?|\.\d{1,3})$/.test(str.trim())?Math.round(Number(str)*1000):null}
function showHint(){let q=current();tip=hint(q,null,Math.max(1,s.run.tries));$('msg').innerHTML='<div class="hint">'+tip+'</div>';if($('drawing'))draw()}
function hint(q,n,tries){
let v=q.a;
if(tries>=3&&q.k==='fit'&&q.t==='number')return q.h+' One wall measures '+fmt(v)+' in.';
if(tries>=3)return q.t==='part'?'Look at marker '+ 'ABCDEFGH'[q.idx]+'. '+q.h:q.t==='choice'?q.h+' Choose “'+q.a+'”.':q.t==='inspect'?q.h+' Use '+surfaces[q.j]+'. Read '+fmt(v-v%100)+' plus '+fmt(v%100)+' inches.':q.h||(q.k==='read'||q.k==='edge'?'Whole inches '+Math.floor(v/1000)+', tenths '+fmt(Math.floor(v%1000/100)*100)+', dial '+fmt(v%100)+'.':'Work toward '+fmt(v)+' in. Check each tick.');
if(q.h&&!(q.t==='inspect'&&stage===2))return q.h;
if(q.t==='set'&&q.k==='dial'&&tries===1)return 'The pointer turns clockwise. A mark labeled 10 adds 0.010 inch.';
if(q.t==='set')return tries===1?'Check the last two digits against the pointer. Each step changes the value by 0.001.':'Your current setting is '+fmt(pos)+' in. Move '+(pos<v?'forward':'backward')+' by '+Math.abs(pos-v)+' ticks.';
if(q.k==='dial')return tries===1?'Read clockwise from zero. A single small tick means 0.001, not 0.010.':'Count '+Math.floor(v/10)+' groups of ten ticks and '+v%10+' more.';
if(q.k==='beam')return tries===1?'Look just left of the red edge on the bottom row. Count only marks it has reached.':'Start with '+Math.floor(v/1000)+' whole inches and add '+Math.floor(v%1000/100)+' tenths.';
if(tries===2)return 'The main scale contributes '+fmt(v-v%100)+' in. Now add the dial reading in thousandths.';
if(n!==null){
if(n===v%1000&&v>=1000)return 'You left out the whole inches. Start with the last large number on the lower scale.';
if(n===v-v%100)return 'You have the beam reading. Add the pointer value in thousandths.';
if(n===v-Math.floor(v%1000/100)*100)return 'Check the tenths between the whole inch and the red edge.';
if(Math.abs(n-v)===100)return 'You are one tenth off. Watch which graduation the reference edge has actually reached.';
if(n===v*10||n===v*100||n*10===v)return 'Check the decimal place. Each small dial tick is one thousandth of an inch.';
if(Math.floor(n/100)===Math.floor(v/100))return 'The main scale looks right. Read the long end of the needle clockwise.'}
return 'Read whole inches and completed tenths at the red edge. Then add the dial value.'}
function problem(txt){$('msg').innerHTML='<div class="hint">'+txt+'</div>'}
function submitQ(){
if(good)return advance();
let r=s.run,q=current(),n,ok;
if(q.t==='inspect'&&stage<2){
let i=+$('response').querySelector('input:checked').value;
if(i!==q.j)q.wrong=true;
if(i!==q.j&&!r.exam){q.wrong=false;return miss(q,null)}
stage++;r.stage=stage;tip='';save();return renderQ()}
if(q.t==='choice'){n=q.o[+$('response').querySelector('input:checked').value];sel=n}
else if(q.t==='part'){if(!sel)return problem('Select a letter first.');n=sel}
else if(q.t==='set'||q.t==='zero')n=pos;
else {n=parseIn($('num').value);if(n===null)return problem('Enter inches as a decimal with up to three places, such as 0.125.');
if($('g0')){let a=q.a,fields=[a-a%1000,Math.floor(a%1000/100)*100,a%100];for(let i=0;i<3;i++)if(parseIn($('g'+i).value)!==fields[i])return problem(['Whole inches','Tenths','Dial'][i]+' should be '+fmt(fields[i])+' in. Try that part again.')}}
ok=n===q.a&&!q.wrong;
if(r.exam){if(!ok)r.miss.push(q);return advance()}
if(!ok)return miss(q,n);
good=true;tip='';feedback=q.t==='choice'||q.t==='part'?q.h:q.t==='zero'?'Lock the bezel and recheck zero.':q.k==='read'||q.k==='edge'||q.k==='inspect'?breakdown(q.a):fmt(q.a)+' in.';
renderQ()
}
function miss(q,n){
let r=s.run;r.tries++;tip=hint(q,n,r.tries);
if(!q.follow&&r.tries===1){
let count=q.t==='choice'?2:1;
for(let i=0;i<count;i++){
let e=extra(q.k,q);for(let j=0;j<20&&(e.p===q.p&&e.a===q.a||i&&e.p===r.list[r.i+1].p&&e.a===r.list[r.i+1].a);j++)e=extra(q.k,q);
r.list.splice(r.i+1,0,{...e,follow:true})}
tip+=' You’ll get '+count+' more question'+(count===1?'':'s')+' to practice this.'}
if((!q.follow&&r.tries===3&&q.t!=='choice')||(q.follow&&r.tries===3))r.list.splice(r.i+1,0,{...extra(q.k,q),follow:true});
save();if(r.tries===3||r.tries===1&&!q.follow&&q.t==='choice')renderQ();else {problem(tip);if($('drawing'))draw()}
}
function advance(){
let r=s.run;r.i++;r.tries=0;r.stage=0;
if(r.i<r.list.length){save();return resume()}
delete s.run;
if(r.exam){let score=15-r.miss.length;if(score<14||r.miss.some(q=>q.critical)){s.failed=r.miss;save();return results()}
s.level=8;s.score=score;s.date=new Date().toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});save();return certificate()}
if(!r.review)s.level++;save();nav('complete');
app.innerHTML=`<section class="panel finish">${icon('check',48)}<h2>${r.review?'Review complete':'Level '+s.level+' complete'}</h2><p>Up next · ${levels[s.level][0]}</p>${btn(r.review?'Take a new exam':'Continue','openLevel('+s.level+')')} ${btn('Training path','home()','secondary')}</section>`
}
function reviewItems(){let a=[];for(let q of s.failed){let k=q.k;if(!a.some(x=>x.k===k&&(k!=='inspect'&&k!=='surface'||x.j===q.j&&x.idx===q.idx)))a.push(q)}return a}
function results(){
nav('review');app.innerHTML=`<section class="panel finish"><div class="tag">Certification exam</div><h2>${15-s.failed.length} / 15 correct</h2><p>${8-s.failed.filter(q=>q.critical).length} of 8 required full readings correct. You need all 8 and at least 14 total.</p><h3>Practice before your next attempt</h3>${reviewItems().map(q=>'<p>'+skills[q.k]+(q.k==='surface'?' · '+q.a:q.k==='inspect'?' · '+surfaces[q.j]:'')+' · 3 questions</p>').join('')}${btn('Start targeted review','review()')}</section>`}
function review(){s.run={review:true,i:0,list:reviewItems().flatMap(q=>Array.from({length:3},()=>extra(q.k,q)))};delete s.failed;save();resume()}
home()
