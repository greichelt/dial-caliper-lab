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
if(![5,6,9].includes(s.lessonVersion)){
  if(s.run){
    s.run.list=s.run.list.map(updateQuestion);
    s.run.miss=s.run.miss?.map(updateQuestion);
  }
  if(s.failed)s.failed=s.failed.map(updateQuestion)
}
// Keep finished levels, answer history, exam scores and the current question number.
if(![6,9].includes(s.lessonVersion) && s.run){
  const r=s.run;
  r.list=r.list.map(q=>{
    if(q.k==='part')return {...q,...part(q.idx,!!(q.describe||q.follow))};
    if(q.k==='surface')return {...q,...surface(q.idx)};
    if(s.level===0&&q.t==='choice'){
      if(q.follow)return q;
      return {...q,...demoQuestion(q.idx,!!q.follow)}
    }
    if(q.t==='zero')return {...q,clip:162};
    return q
  });
  if(s.level===0){
    const present=new Set(r.list.filter(q=>q.t==='choice'&&!q.follow).map(q=>q.idx));
    const at=r.list.findIndex((q,i)=>i>=r.i&&q.t==='zero');
    r.list.splice(at<0?r.list.length:at,0,...demo.flatMap((_,i)=>present.has(i)?[]:[demoQuestion(i)]));
  }
  if(s.level===1&&!r.list.some(q=>q.k==='part'&&q.idx===8))r.list.push(part(8));
}
// Keep old certificates on their original scale. Extend only unfinished exams.
if(s.lessonVersion!==9){
 const refresh=q=>{
   if(q.k==='surface')return {...q,...surface(q.idx)};
   if(q.t==='inspect')return {...q,...inspect(q.j,q.v)};
   if(q.t==='choice'&&q.k==='use'){
     return {...q,...(q.clip!=null?demoQuestion(q.idx,q.variant):mc(q.idx,q.variant))};
   }
   return q
 };
 if(s.level===8)s.examTotal=15;
 if(s.failed){s.failed=s.failed.map(refresh);s.failedTotal=15}
 if(s.run){
   const r=s.run;
   r.list=r.list.map(refresh);
   if(r.miss)r.miss=r.miss.map(refresh);
   if(r.exam&&r.list.length===EXAM.mixed)r.list=withChallenges(r.list);
   save()
 }
}
function save(){s.lessonVersion=9;try{localStorage.setItem(KEY,JSON.stringify(s))}catch{$('storage').textContent='Storage unavailable. Keep this page open.'}}
function nav(m){mode=m;$('overview').className=m==='free'?'':'active';$('sandbox').className=m==='free'?'active':'';$('help').innerHTML=icon('book')+'<span>Reference</span>';$('help').hidden=!!(s.run?.exam);$('sandbox').disabled=!!s.run?.exam;scrollTo(0,0)}
function modal(html){pop.innerHTML='<div class="right">'+btn('Close','pop.close()','plain')+'</div>'+html;pop.showModal()}
function guide(){if(!s.run?.exam)modal(`<h2>Quick reference</h2><div class="plate">${instrument(1437,'zoom')}</div><h3>1.400 + 0.037 = 1.437 in</h3><p><b>1. Main scale.</b> Find the last big number reached by the red edge. Add 0.100 for each small mark after it.</p><p><b>2. Dial.</b> Count clockwise to the red tip. Each tick adds 0.001 inch.</p><p><b>3. Add.</b> Here the scale reads 1.400. The dial adds 37 ticks, or 0.037. Type 1.437 for the total. Type only the part asked for.</p>${surfaces.map((a,i)=>'<p><b>'+a+'</b> · '+notes[i]+'</p>').join('')}<p>Clean the jaws, close them gently and check zero. Keep the tool straight. Use light pressure.</p><p><b>Two locks.</b> The lower screw holds the numbered ring in place. The upper screw holds the slide in place. Roll the large thumb wheel to move the unlocked slide.</p><p><b>Size limits.</b> The sign ± means to subtract and add the amount. A part can be at either limit.</p>`)}
function reset(){modal('<h2>Clear this browser’s progress?</h2><p>Save your certificate first. This removes all completed levels and the current attempt.</p>'+btn('Clear progress','s={level:0};save();pop.close();home()'))}
function home(){
nav('home');let l=s.level,r=s.run,done=l===8,progress=l+(r&&!r.review?r.i/r.list.length:0);
app.innerHTML=`<section class="hero"><div class="lead"><div class="eyebrow"><i></i> IED &nbsp;/&nbsp; Precision measurement</div>
<h1>Dial Caliper Lab</h1><p>Learn to measure with a manual dial caliper. Start at Level 1. You can try again and get hints as you go.</p>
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
scratch=0;sel="";good=false;tip="";let [title,...steps]=lessons[i],video=videos[i],replay=i<s.level&&!(s.run?.review&&mode==='intro'&&i===skillLesson(current()));
const nextAction=replay?btn('Back to training','home()','secondary'):s.run?btn('Resume questions','resume()'):btn(i===7?'Begin exam':'Start questions','start('+i+')');
const player=video?`<div id="movie" class="movie">${icon('video',48)}<h3>${video[1]}</h3><span>${video[2]}</span>${btn('Play video','watch('+i+')','light')}</div>`:'';
const videoLink=video?`<a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${video[0]}">Open on YouTube</a>`:'';
if(i===0){
 app.innerHTML=`<div class="first-lesson">${levelHeader(i,levels[i][2]+' min')}
 <section class="panel"><h2>${title}</h2><p>${steps[0]}</p>
 ${player}
 <div class="actions">${nextAction}<span class="small">${videoLink}</span></div></section></div>`;
 return
}
app.innerHTML=levelHeader(i,levels[i][2]+' min')+`<section class="panel"><div class="split${i===1?' parts-lesson':''}"><div><div class="tag red">${video?'Watch & explore':i===7?'Final check':'Explore'}</div><h2>${title}</h2><p>${steps[0]}</p><ol class="steps">${steps.slice(1).map(x=>'<li>'+x+'</li>').join('')}</ol>
${i===1?`<div class="part-menu">${['Measure','Read','Adjust'].map((name,g)=>'<div><b>'+name+'</b><div>'+parts.map((a,j)=>(j<4?0:j<6?1:2)===g?'<button type="button" aria-pressed="false" data-feature="'+j+'" onclick="explore('+j+')">'+a+'</button>':'').join('')+'</div></div>').join('')}</div>`:''}
${i===7?'<p>After you pass, type your name to make your PDF. Turn it in on Google Classroom.</p>':''}
</div>
<div>${video?`${player}<p class="small">If the video will not play, use the steps in this lesson. ${videoLink}</p><div class="plate">${scaleDetail(1437)}</div><p class="small">The big 1 and four small marks give 1.400 inches. Stop at 4 because the edge is short of 5.</p>`:
i===1?`<div id="explore" aria-live="polite"></div>`:i===6?`<div class="plate">${specimen(2,true)}</div><p>The green bar rests flat on the rim. The rod reaches the bottom. The red arrow shows the depth.</p>`:i===7?`<div class="movie">${icon('award',65)}<h3>28 / 30 to pass</h3>Get all 8 required readings right.</div>`:`<div id="machine"></div><div id="answer"></div>`}</div></div>
<div class="actions">${nextAction}</div></section>`;
if(i===1)explore(0);if([2,4,5].includes(i))live()
}
function watch(i){if(location.protocol==='file:'){window.open('https://www.youtube.com/watch?v='+videos[i][0],'_blank','noopener');return}$('movie').innerHTML=`<iframe title="${videos[i][1]}" allowfullscreen allow="autoplay; encrypted-media; fullscreen" src="https://www.youtube-nocookie.com/embed/${videos[i][0]}?autoplay=1&rel=0"></iframe>`}
function replayClip(seconds){
 const label=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
 return '<a class="clip" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v='+videos[0][0]+'&amp;t='+seconds+'s">Replay on YouTube at '+label+' ↗</a>'
}
function explore(j){
 document.querySelectorAll('[data-feature]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.feature)===j)));
 $('explore').innerHTML=`<div class="tag">Part ${j+1} of ${parts.length}${j===3?' · Side view of the back':''}</div><h3>${parts[j]}${j===3?' (step gauge)':''}</h3>${partPicture(j)}<p>${purposes[j]}</p><div class="endrow">${replayClip(cues[j])}${btn(j===8?'Back to first part':'Next part','explore('+((j+1)%9)+')','secondary')}</div>`
}
function free(){if(s.run?.exam)return;nav('free');pos=1437;zoom=false;unit=0;scratch=0;app.innerHTML=`<div class="endrow"><h2>Practice lab</h2>${btn('Back to training','home()','secondary')}</div><section class="panel"><p>Move the slider to open the jaws. Tap +1 or −1 to move one tick. Choose Challenge me to try a target size. Choose Show breakdown to see the math.</p><div id="machine"></div><div id="answer"></div><div class="actions">${btn('Challenge me','challenge()','dark')}${btn('Show breakdown','scratch=0;live()','secondary')}${btn('Close jaws','change(0)','secondary')}</div></section>`;live()}
function challenge(){scratch=val();change(0)}
function controls(lo,hi,stepLabel){
return `<div class="controls">${btn('−1','change(pos-1)','secondary')}<input type="range" aria-label="${stepLabel}" min="${lo}" max="${hi}" step="1" value="${pos}" oninput="change(+this.value)" id="slider">${btn('+1','change(pos+1)','secondary')}</div><div class="small center">${stepLabel} · Move one tick at a time</div>`}
function breakdown(v){return `<div class="sum">${fmt(Math.floor(v/1000)*1000)} + ${fmt(Math.floor(v%1000/100)*100)} + ${fmt(v%100)} = <b>${fmt(v)} in</b></div>`}
function change(n){let el=$('slider');if(!el)return;el.value=n;pos=+el.value;draw();if(mode==='quiz'&&current().challenge){current().jawPosition=pos}}
function draw(){
const q=mode==='quiz'?current():null, dial=q?q.m==='dial':mode==='intro'&&view===2, z=q?.t==='zero',fixed=q&&!['zero','set'].includes(q.t);
let v=z?0:fixed?q.v:pos, beam=q?.m==='beam';
let m=dial?'dial':beam?'beam':zoom?'zoom':'full';
if(zoom==='detail'&&!dial){
  $('drawing').innerHTML=(beam?'':instrument(v,'dial',z?pos:0))+(z?'':scaleDetail(v));
}else{
  $('drawing').innerHTML=instrument(v,m,z?pos:0,tip?'edge':'');
}
if(q?.challenge){
  $('challengeFocus').innerHTML=instrument(v,'dial').replaceAll('id="','id="detail-').replaceAll('url(#','url(#detail-')+scaleDetail(v);
  $('submitJaw').disabled=pos===0;
}
if(!q)$('answer').innerHTML=scratch?`<div class="sum">Set the jaws to ${fmt(scratch)} in. ${scratch===pos?'✓ Correct!':''}</div>`:dial?`<div class="sum">${v} ticks = ${fmt(v)} in</div>`:breakdown(v)
}
function live(){let q=mode==='quiz'?current():null,z=q?.t==='zero',dial=q?q.m==='dial':mode==='intro'&&view===2,can=!q||['set','zero'].includes(q.t);
const beam=q?.m==='beam';
const modes=q?.challenge?[[false,'Full tool'],[true,'Close-up']]:beam?[[true,'Tool view'],['detail','Enlarge scale']]:[[false,'Full tool'],[true,'Close-up'],['detail',z?'Enlarge dial':'Magnify']];
const views=dial?'':`<div class="view-choices" role="group" aria-label="Caliper view">${modes.map(([v,name])=>`<button type="button" aria-pressed="${v===zoom}" onclick="zoom=${v==='detail'?"'detail'":v};live()">${name}</button>`).join('')}</div>`;
$('machine').innerHTML=`<div class="plate">${views}<div id="drawing" class="${can?'grab':''} ${zoom==='detail'?'details':''}"></div></div>${can?controls(z?-25:0,z?25:dial?99:6000,z?'Turn the ring':dial?'Move the pointer':'Move the jaws'):''}`;
draw();if(!can)return;
if(q?.challenge)$('slider').onchange=()=>save();
let el=$('drawing'),x0,p0,ratio;
el.onpointerdown=e=>{if(e.button!==0)return;el.setPointerCapture(e.pointerId);x0=e.clientX;p0=pos;let svg=el.querySelector('.scale-detail')||el.querySelector('svg');ratio=svg.viewBox.baseVal.width/svg.getBoundingClientRect().width/.156;drag=true;if(dial)el.onpointermove(e)};
el.onpointermove=e=>{if(!drag||!el.hasPointerCapture(e.pointerId))return;if(dial){let b=el.getBoundingClientRect();change((100+Math.round(Math.atan2(e.clientX-b.left-b.width/2,b.top+b.height/2-e.clientY)*50/Math.PI))%100)}else change(p0+Math.round((e.clientX-x0)*(z?.22:ratio)))};
el.onlostpointercapture=()=>drag=false
}
function start(l){if(s.run)return resume();s.run={list:build(l),i:0,miss:[],exam:l===7};delete s.failed;delete s.failedTotal;save();resume()}
function current(){return s.run.list[s.run.i]}
function resume(){
nav('quiz');let r=s.run,q=current();sel='';tip='';good=false;stage=r.stage||0;feedback='';zoom=q.challenge?false:q.m==='beam'||q.t==='zero'?'detail':true;pos=q.jawPosition??q.start??(q.a===0?7:0);r.tries=r.tries||0;
if(r.tries&&!r.exam)tip=hint(q,null,r.tries);
renderQ()
}
const positions=['Close the large jaws around the outside.','Open the small jaws against the inside walls.','Rest the end of the bar flat on the rim and lower the rod.','Rest one flat back surface on each ledge.'];
function skillLesson(q){
 if(q.t==='zero'||q.k==='use'&&q.clip!=null)return 0;
 if(q.k==='use')return [10,11,12,13].includes(q.idx)?5:q.idx===14?1:[5,6,7,9].includes(q.idx)?3:0;
 return {surface:1,part:1,dial:2,beam:3,read:4,set:4,edge:5,fit:6,inspect:6}[q.k]
}
function renderChallenge(q,r){
 app.innerHTML=levelHeader(s.level,'Exam · Part 2 of 2')+`
 <section class="panel quiz challenge">
 <div class="endrow"><span class="tag red">Jaw challenge ${q.challenge} of ${EXAM.challenges}</span><b>Question ${r.i+1} of ${r.list.length}</b></div>
 ${bar(r.i/r.list.length*100)}
 <h2>Set the jaws to <strong>${fmt(q.a)} in</strong></h2>
 <div class="jaw-grid"><div><div id="machine"></div>
 <p>Drag the slider or the caliper. Use +1 or −1 to move 0.001 inch. Check both scales before you submit.</p></div>
 <div class="plate" id="challengeFocus" aria-label="Enlarged dial and inch scale"></div></div>
 <div class="actions"><button class="primary" id="submitJaw" disabled onclick="submitQ()">${q.challenge===EXAM.challenges?'Submit final setting':'Submit setting'}</button></div></section>`;
 live()
}
function renderQ(){
let r=s.run,q=current(),inspect=q.t==='inspect',pickSurface=inspect&&stage===0,number=q.t==='number'||inspect&&stage===2, machine=number&&q.v!=null||q.t==='set'||q.t==='zero', options=pickSurface?surfaces:q.o;
if(q.challenge&&r.exam)return renderChallenge(q,r);
if(inspect&&!q.order){q.order=mix([0,1,2,3]);q.moves=mix([0,1,2,3]);}
let visual=inspect&&stage<2?'<div class="plate workpiece">'+specimen(q.j,false)+'</div>':machine?'<div id="machine"></div>':questionPicture(q);
let guided=!r.exam&&r.tries>=3&&number&&['read','edge'].includes(q.k)&&!good;
app.innerHTML=levelHeader(s.level,r.review?'Targeted practice':r.exam?'Exam · Part 1 of 2':'Practice')+`
<section class="panel quiz"><div class="endrow"><span class="tag red">${r.review?'Review':q.critical?'Required reading':r.exam?'Exam':q.k==='use'&&q.clip!=null?'Tool basics':skills[q.k]}</span><b>Question ${r.i+1} of ${r.list.length}</b></div>${bar((r.i+(good?1:0))/r.list.length*100)}
<h2>${q.p}</h2>${q.k==='part'&&q.idx===3?'<p>Side view of the back of the caliper</p>':''}${inspect?'<p>'+'<b>Step '+(stage+1)+' of 3</b> · '+inspectionPrompt(q.j,stage)+'</p>':''}
<div class="${visual?'split visual':''}"><div>${visual}</div>
<form id="response" autocomplete="off"><fieldset ${good?'disabled':''}>
${options?`<div class="choices">${(pickSurface?q.order:options.map((_,i)=>i)).map(i=>`<label><input type="radio" name="option" value="${i}" ${sel===options[i]?'checked':''} required><span>${options[i]}</span></label>`).join('')}</div>`:''}
${inspect&&stage===1?'<div class="choices">'+q.moves.map(i=>`<label><input type="radio" name="position" value="${i}" required>${positions[i]}</label>`).join('')+'</div>':''}
${number?`${inspect?'<div class="contact">'+specimen(q.j,true)+'</div>':''}${guided?'<p>Break it into three parts. Type each amount in inches, then enter the total.</p>'+['Whole inches (like 2.000)','Tenths only (like 0.300)','Dial only (like 0.015)'].map((x,i)=>`<label class="field">${x}<input required inputmode="decimal" id="g${i}" placeholder="0.000"></label>`).join(''):''}<label class="field">${q.m==='dial'?'Dial only':q.m==='beam'?'Main scale only':q.calc?'One wall':'Total size'} (in)<input id="num" inputmode="decimal" required placeholder="0.000" maxlength="12" value="${good?fmt(q.a):''}"></label>${good?'':'<p class="small">Type the size in inches, like 0.026. Leave off the unit.</p>'}`:''}
${q.t==='zero'?'<p>Move the slider to turn the ring. The pointer stays still. Use +1 or −1 for a single tick.</p>':q.t==='set'?'<p>Move the slider close to the target. Use +1 or −1 to finish. Read the tool to check your work.</p>':''}
</fieldset>
<div role="status" id="msg" aria-live="polite">${good?'<div class="ok"><b>Correct.</b> '+feedback+'</div>':tip?'<div class="hint">'+tip+'</div>':''}</div>
<div class="actions">${good?btn(r.i===r.list.length-1?'Finish practice':'Continue','advance()'):`<button type="submit" class="primary">${inspect&&stage<2?(r.exam?'Submit step':'Check step'):r.exam?'Submit answer':q.t==='set'||q.t==='zero'?'Check setting':'Check answer'}</button>${r.exam?'':btn('Hint','showHint()','secondary')}`}</div>
${!r.exam&&q.clip!=null?replayClip(q.clip):''}
</form></div></section>${r.exam?'':btn(r.review?'Review this skill':'Replay lesson','intro('+(r.review?skillLesson(q):s.level)+')','plain')}`;
if(machine){live();if(good&&$('slider'))$('machine').inert=true}
$('response').onsubmit=e=>{e.preventDefault();submitQ()};if(good)$('response').querySelector('button').focus({preventScroll:true})
}
function parseIn(str){return /^(?:\d+(?:\.\d{0,3})?|\.\d{1,3})$/.test(str.trim())?Math.round(Number(str)*1000):null}
function showHint(){let q=current();tip=hint(q,null,Math.max(1,s.run.tries));$('msg').innerHTML='<div class="hint">'+tip+'</div>';if($('drawing'))draw()}
function hint(q,n,tries){
 const v=q.a;
 if(q.t==='zero'){
  if(!pos)return 'The red tip lines up with 0. Check your setting.';
  if(tries<2)return q.h;
  return 'Use '+(pos>0?'−1':'+1')+' for '+Math.abs(pos)+' more '+(Math.abs(pos)===1?'tick.':'ticks.');
 }
 if(q.t==='choice'){
  if(tries>=3)return explain(q)+' Choose “'+q.a+'”.';
  if(q.k==='fit'&&q.v!=null&&tries===2)return 'Compare the size with 1.245 and 1.255. Both limits are allowed.';
  return q.h
 }
 if(q.calc){
  if(tries===1)return q.h;
  return 'Both walls measure '+fmt(2*v)+' in together. Divide that by 2.'+(tries>=3?' One wall measures '+fmt(v)+' in.':'')
 }
 if(q.t==='inspect'&&stage<2)return notes[q.j]+(tries>=3?' Choose “'+(stage===0?surfaces[q.j]:positions[q.j])+'”':'');
 if(q.t==='set'){
  if(pos===v)return 'The tool matches the target. Check your setting.';
  if(tries===1)return q.k==='dial'?'Read the last two digits as ticks. Start at 0 and count clockwise.':'Set the whole inches and tenths first. Then match the last two digits on the dial.';
  const diff=Math.abs(pos-v);
  return 'You are at '+fmt(pos)+' in. Move '+(pos<v?'up':'down')+' by '+fmt(diff)+' in.'+(diff<=20?' Use '+(pos<v?'+1':'−1')+' for '+diff+(diff===1?' tick.':' ticks.'):' Drag the slider closer first.')
 }
 if(q.k==='dial'){
  if(tries===1)return 'Start at 0 and count clockwise to the red tip. A tick adds 0.001 inch. The number 10 means 0.010 inch.';
  return 'Start at '+Math.floor(v/10)*10+' on the dial. Count '+v%10+' more ticks.'+(tries>=3?' That makes '+v+' ticks, or '+fmt(v)+' in.':'')
 }
 if(q.k==='beam'){
  if(tries===1)return 'Find the last big number at or before the red edge. Count the small marks after it. Leave out the dial.';
  return 'Start with '+fmt(v-v%1000)+' in. Add '+(v%1000/100)+' tenths.'+(tries>=3?' The main scale reads '+fmt(v)+' in.':'')
 }
 if(tries>=3)return 'The main scale shows '+fmt(v-v%1000)+' + '+fmt(Math.floor(v%1000/100)*100)+'. The dial adds '+fmt(v%100)+'. Add all three.';
 if(tries===2)return 'The main scale reads '+fmt(v-v%100)+' in. Count the ticks on the dial. Each tick adds 0.001 inch.';
 if(n!=null){
  if(n===v%1000&&v>=1000)return 'You left out the whole inches. Find the last big number on the lower scale.';
  if(n===v-v%100)return 'You have the main scale. Add the dial. Each tick adds 0.001 inch.';
  if(n===v-Math.floor(v%1000/100)*100)return 'Check the small marks after the last whole inch. Each adds 0.100 inch.';
  if(Math.abs(n-v)===100)return 'You are one tenth off. Check the last mark the red edge has reached.';
  if(n===v*10||n===v*100||n*10===v)return 'Check the decimal point. Each small dial tick is one thousandth of an inch.';
  if(Math.floor(n/100)===Math.floor(v/100))return 'Your main scale looks right. Count clockwise to the long red tip.'
 }
 return 'Read the whole inches and tenths at the red edge. Then add the dial reading.'
}
function explain(q){
 if(q.calc)return '('+fmt(q.inside+2*q.a)+' − '+fmt(q.inside)+') ÷ 2 = '+fmt(q.a)+' in per wall.';
 if(q.k==='fit'&&q.v!=null)return 'The allowed range is 1.245 through 1.255 inches. '+fmt(q.v)+(q.a==='Accept'?' is within that range.':q.v<1245?' is too small.':' is too large.');
 if(q.peg)return 'The peg is '+fmt(q.peg-q.hole)+' in wider than the hole. The hole needs to be a little wider than the peg.';
 if(q.t==='choice')return q.h;
 if(q.t==='zero')return 'The pointer lines up with 0. On the real tool, lock the ring and check zero again.';
 if(q.k==='dial')return q.a+(q.a===1?' tick':' ticks')+' × 0.001 = '+fmt(q.a)+' in.';
 if(q.k==='beam')return fmt(q.a-q.a%1000)+' + '+fmt(q.a%1000)+' = '+fmt(q.a)+' in on the main scale.';
 return breakdown(q.a)
}
function problem(txt){$('msg').innerHTML='<div class="hint">'+txt+'</div>'}
function submitQ(){
if(good)return advance();
if(current().challenge&&pos===0)return;
let r=s.run,q=current(),n,ok;
if(q.t==='inspect'&&stage<2){
let i=+$('response').querySelector('input:checked').value;
if(i!==q.j){if(!r.exam)return miss(q,null);q.wrong=true}
stage++;r.stage=stage;r.tries=0;tip='';save();renderQ();if(!r.exam)$('msg').innerHTML='<div class="ok">Step '+stage+' is correct. Now try step '+(stage+1)+'.</div>';return}
if(q.t==='choice'){n=q.o[+$('response').querySelector('input:checked').value];sel=n}
else if(q.t==='set'||q.t==='zero')n=pos;
else {
const raw=$('num').value.trim();
if(!r.exam&&q.k==='dial'&&/^\d{1,2}$/.test(raw)&&Number(raw)>0){
  const msg='Use inches. For '+raw+' ticks, type '+fmt(Number(raw))+'.';
  if(Number(raw)!==q.a){miss(q,Number(raw));problem(msg+' '+tip)}else problem(msg);
  return
}
n=parseIn(raw);if(n===null)return problem('Type only a number in inches. Use up to three digits after the decimal point, like 0.125.');
if($('g0')){let a=q.a,fields=[a-a%1000,Math.floor(a%1000/100)*100,a%100];for(let i=0;i<3;i++)if(parseIn($('g'+i).value)!==fields[i])return problem(['Whole inches','Tenths','Dial'][i]+' should be '+fmt(fields[i])+' in. Try that part again.')}}
ok=n===q.a&&!q.wrong;
if(r.exam){if(!ok)r.miss.push(q);return advance()}
if(!ok)return miss(q,n);
good=true;tip='';feedback=explain(q);
renderQ()
}
function miss(q,n){
let r=s.run;r.tries++;tip='Try again. '+hint(q,n,r.tries);
if(!q.follow&&r.tries===1&&!r.added){
r.added=true;let count=q.t==='choice'&&q.clip==null?2:1;
for(let i=0;i<count;i++){
let e=extra(q.k,q,i);for(let j=0;j<20&&(e.p===q.p&&e.a===q.a||i&&e.p===r.list[r.i+1].p&&e.a===r.list[r.i+1].a);j++)e=extra(q.k,q,i);
r.list.splice(r.i+1,0,{...e,follow:true})}
tip+=' You’ll get '+count+' more question'+(count===1?'':'s')+' to practice this.'}
if(!q.follow&&r.tries===3&&q.t!=='choice'&&!r.coached){
 r.coached=true;
 r.list.splice(r.i+1,0,{...extra(q.k,q),follow:true})
}
save();if(r.tries===3||r.tries===1&&!q.follow)renderQ();else {problem(tip);if($('drawing'))draw()}
}
function advance(){
let r=s.run;r.i++;r.added=false;r.coached=false;r.tries=0;r.stage=0;
if(r.i<r.list.length){save();return resume()}
delete s.run;
if(r.exam){
 const score=r.list.length-r.miss.length;
 if(score<EXAM.pass||r.miss.some(q=>q.critical)){
   s.failed=r.miss;s.failedTotal=r.list.length;save();return results()
 }
 s.examTotal=r.list.length;s.jawScore=EXAM.challenges-r.miss.filter(q=>q.challenge).length;
s.level=8;s.score=score;s.date=new Date().toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});save();return certificate()}
if(!r.review)s.level++;save();nav('complete');
app.innerHTML=`<section class="panel finish">${icon('check',48)}<h2>${r.review?'Review complete':'Level '+s.level+' complete'}</h2><p>Up next · ${levels[s.level][0]}</p>${btn(r.review?'Take a new exam':'Continue','openLevel('+s.level+')')} ${btn('Training path','home()','secondary')}</section>`
}
function reviewItems(){let a=[];for(let q of s.failed){let k=q.k;if(!a.some(x=>x.k===k&&(k!=='inspect'&&k!=='surface'||x.j===q.j&&x.idx===q.idx)))a.push(q)}return a}
function results(){
const total=s.failedTotal||totalQuestions,legacy=total===15,missedJaws=s.failed.filter(q=>q.challenge).length;
nav('review');app.innerHTML=`<section class="panel finish"><div class="tag">Certification exam</div><h2>${total-s.failed.length} / ${total} correct</h2><p>${8-s.failed.filter(q=>q.critical).length} of 8 required readings correct. </p>${legacy?'<p>Your next exam has 30 questions.</p>':'<p>Mixed questions · '+(EXAM.mixed-s.failed.length+missedJaws)+' / '+EXAM.mixed+' &nbsp; · &nbsp; Jaw challenges · '+(EXAM.challenges-missedJaws)+' / '+EXAM.challenges+'</p>'}<p>To pass, get all 8 required readings and at least 28 of 30 questions right.</p><h3>Practice before your next attempt</h3>${reviewItems().map(q=>'<p>'+skills[q.k]+(q.k==='surface'?' · '+q.a:q.k==='inspect'?' · '+surfaces[q.j]:'')+' · 3 questions</p>').join('')}${btn('Start targeted review','review()')}</section>`}
function review(){s.run={review:true,i:0,list:reviewItems().flatMap(q=>Array.from({length:3},(_,i)=>extra(q.k,q,i)))};delete s.failed;delete s.failedTotal;save();resume()}
home()
