const levels=[
['Meet the caliper','Learn what it measures and how to check zero.',9,'video'],
['Choose the right surfaces','Find the parts and learn four ways to measure.',6,'tool'],
['Read the dial','Count the small marks and move the pointer.',6,'dial'],
['Read the main scale','Find whole inches and tenths of an inch.',8,'scale'],
['Put it all together','Read both scales and set the jaws to a size.',9,'move'],
['Spot the error','Check for a tilt or a missed mark near zero.',5,'search'],
['Inspect a part','Measure a part and check if it fits.',7,'cube'],
['Certification exam','Show what you can do without hints.',10,'award']
]
const videos={0:['yy0dRXkUF94','Dial Caliper 101','AJAC · Advanced Manufacturing Apprenticeships'],3:['7TV90CDS3f0','How Do You Read Measurements Taken With Dial Calipers?','Travers Tool Co.']};
// Each lesson teaches the words and steps that its questions use.
const lessons=[
['What is a dial caliper?',
'A caliper measures small distances more precisely than a ruler. Our tool measures in inches (in). Its round dial shows tiny changes in size.',
'Watch the video. Look for the <b>jaws</b>, the two tips that touch the part. One jaw stays still. The other moves with the <b>slide</b> along a bar called the <b>beam</b>.',
'The large jaws measure the outside. The small jaws measure the inside. A rod measures depth. Two flat faces measure a step in height.',
'Wipe the jaws clean. Close them gently. The long pointer should line up with 0. If it misses, clean and try again.',
'Still off? Keep the jaws closed. Loosen the small lower screw. Turn the ring around the dial (the <b>bezel</b>) to line up 0 with the pointer. Lock the ring and check again.',
'Hold the jaws straight against the part. Touch it lightly. The top screw (the <b>slide lock</b>) holds the jaws still while you read. Loosen it to move the jaws again.'],
['Which parts touch the object?',
'Try each of the four buttons. Orange marks the jaws, rod or faces to use. Green shows the same contact in a side or end view. The red arrow shows the distance to measure.',
'For a round part, the <b>diameter</b> is the distance straight across its center. The outside diameter includes both walls. The inside diameter measures just the opening.',
'Keep the tool straight. For a round opening, measure through the center. If you tilt the tool or squeeze the part, try again. Then use the parts tour below to find all eight parts.'],
['How much does the dial add?',
'Read the long end of the pointer. Its tip is red in this lab. Start at 0 and count clockwise, like the hands of a clock.',
'Each small mark, or <b>tick</b>, adds 0.001 inch. That is one thousandth of an inch. Ten ticks add 0.010 inch. One full turn is 100 ticks, or 0.100 inch.',
'Look at the example. Start at 20, then count 7 more ticks. Type <b>0.027</b> for 27 ticks. For just 4 ticks, type <b>0.004</b>.',
'Move the pointer with the slider. Tap +1 or −1 for one tick. In this level, use only the dial.'],
['How far has the slide moved?',
'Watch the video. On our tool, use the bottom row marked <b>in</b> for inches. The top row uses metric units. In this level, leave out the dial.',
'Find the left edge of the slide. We mark it in red. Read the last big number the edge has reached. That gives you whole inches.',
'Count the small marks after that number. Each one adds a tenth of an inch (0.100). Count a mark if the edge is right on it. Skip any mark the edge has yet to reach.',
'For example, 1 whole inch plus 4 small marks gives <b>1.400</b> inches. Stop there even if the edge is close to the next mark.'],
['How do the two readings fit together?',
'First read the whole inches and tenths at the red edge. Then read the dial. Add the two amounts.',
'In the example, the edge has passed 1 inch and 4 tenths. The dial adds 37 ticks. <b>1.400 + 0.037 = 1.437 inches.</b>',
'Keep all three places after the decimal point. For example, 1.200 plus 9 ticks is <b>1.209</b> inches.',
'Choose <b>Magnify</b> to see both scales up close. To set a size, move the slider near the target. Use +1 or −1 for the last few ticks.'],
['What happens when the pointer reaches 0?',
'Start at 1.099 inches. The scale reads 1.000 and the dial adds 0.099. Tap <b>+1</b> once. The pointer reaches 0 and the scale moves up to 1.100.',
'Tap <b>−1</b> to go back. Watch which mark the red edge has reached. One tick can also take you from 0.999 to 1.000.',
'The pointer can reach 0 while the jaws are open. It means the dial adds 0.000. With the jaws closed, check that the whole tool reads zero. If a part looks tilted, straighten it and measure again.'],
['How do you check a part?',
'For each drawing, follow the red arrow. Pick the part of the caliper to use. Choose how to place it. Then read both scales.',
'A <b>pocket</b> is a hole with a bottom. A <b>step</b> has two flat ledges at different heights.',
'A line across a pipe crosses the wall twice. For equal walls, subtract the inside diameter from the outside diameter. Divide by 2. For example, (1.000 − 0.800) ÷ 2 = <b>0.100 inch</b> per wall.',
'For a peg to slide freely, the hole must be a little wider than the peg.',
'A <b>tolerance</b> tells how far a size may vary. The sign ± means “plus or minus.” For 1.250 ± 0.005 inches, subtract and add 0.005. Accept sizes from <b>1.245 through 1.255</b>, including both ends.'],
['Ready for the exam?',
'You have 15 questions. To pass, get at least 14 right, including all 8 marked <b>Required reading</b>.',
'Choose Magnify for a closer look at a reading. Hints and the practice lab are off during the exam. Check your work before you submit. Each step is final once you submit it.',
'One question has three steps. You need all three steps right for that point. If you need another try, practice the skills you missed. Then take a new exam.']
]
const surfaces=['Outside jaws','Inside jaws','Depth rod','Step faces'];
const notes=[
'Close the large bottom jaws around the part. Let both flat sides touch it lightly.',
'Put the small top jaws in the opening. Spread them until they touch both inside walls.',
'Rest the flat end of the beam on the rim. Slide the thin rod down to the bottom.',
'Use both flat faces on the back. Rest the moving face on the higher ledge. Open the tool until the fixed face touches the lower ledge.'];
const keys=['outside','inside','depth','step'];
const jobs=[
['Which part measures the thickness of a wood block?',0],
['Which part measures straight across the opening of a pipe?',1],
['Which part measures from the top of a hole down to its flat bottom?',2],
['A block has two flat ledges. Which pair on the back measures the change in height?',3],
['Which part measures the outside width of a round bolt?',0],
['Which part measures the gap between the side walls of a slot?',1],
['Which part reaches from the rim of a pocket down to its floor?',2],
['A plate has a high ledge and a low ledge. Which two faces on the back touch them?',3],
['Which part measures the full width of a brick from one outer side to the other?',0],
['Which part measures the width of the hole in a washer?',1],
['Which part extends from the end of the beam to the bottom of a cup?',2],
['Which pair of flat faces can rest on two ledges to measure a change in height?',3]]
const parts=[...surfaces,'Reference edge','Dial','Slide lock','Thumb wheel'];
const purposes=[...notes,
'This is the left edge of the slide. Read the last mark it has reached on the lower scale.',
'This round face has a pointer. Its long end shows the extra thousandths of an inch.',
'Tighten this top screw to hold the slide still. Loosen it before you move the jaws.',
'Roll this round wheel below the beam with your thumb to move the slide.'];
const bank=[
['Why use a dial caliper instead of a classroom ruler?', 'To see tiny changes in thickness','To measure a longer distance','To record the size on its own','One small dial mark shows a change of 0.001 inch.'],
['How do you check zero before you measure?', 'Clean the jaws, close them gently and look for 0','Open the jaws as far as they go','Lock the jaws open and look for 0','Dirt or a gap can keep the jaws from closing all the way.'],
['Which part holds the jaws still while you read?', 'The slide lock','The depth rod','The dial pointer','The top screw holds the slide in place.'],
['Which list gives the four ways to measure with this caliper?', 'Outside, inside, depth and step height','Outside, inside, weight and depth','Inside, step height, time and speed','A caliper measures distances. Think about the two sets of jaws, the rod and the two back faces.'],
['How should the jaws touch a block?', 'Straight and light against both sides','At a slant across the block','As tightly as you can squeeze','A tilt or a tight squeeze can change the reading.'],
['Where do you read whole inches on our caliper?', 'The bottom row on the beam','The top row on the beam','The round dial','Look for the row marked “in” for inches.'],
['As you open the jaws, how much does one full turn of the pointer add?', '0.100 inch','1.000 inch','0.010 inch','A turn is 100 ticks. Multiply 100 by 0.001 inch.'],
['Which mark gives the main scale reading?', 'The last mark the red edge has reached','The next mark ahead of the edge','The nearest whole inch','Count a mark as soon as the edge reaches it. Never round up.'],
['The clean jaws are closed. Which part can you turn to line up 0 with the pointer?', 'The unlocked ring around the dial','The slide lock','The thumb wheel','The ring is called the bezel. It turns the printed numbers.'],
['How much does one small tick on the dial add?', '0.001 inch','0.100 inch','0.010 inch','One full turn is 0.100 inch. Split that into 100 equal steps.'],
['The jaws are closed but the pointer misses 0. What should you do first?', 'Check for dirt, wipe the jaws and close them again','Subtract a tenth from each reading','Squeeze the jaws harder','Even a speck of dirt can hold the jaws apart. Check for it before turning the ring.'],
['You get two different readings. The jaws look tilted. What should you do?', 'Straighten the jaws and measure again gently','Find the average of the two readings','Keep the larger reading','Both flat faces should touch the block evenly.'],
['What comes one tick after 0.999 inch as you open the jaws?', '1.000 inch','0.900 inch','1.100 inches','Add 0.001 inch. You just reached a whole inch.'],
['The jaws are open and the pointer is at 0. What size do you record?', 'The main scale reading with 0.000 added','Always 0.000 inch','Always 1.000 inch','The pointer returns to 0 every tenth of an inch. Read the main scale.'],
['How do you hold the tool to measure the depth of a hole?', 'Rest the end of the beam flat on the rim','Hang a large jaw over the rim','Balance the tool on the tip of the rod','The end of the beam must sit flat so the rod goes straight down.'],
['What moves with the sliding jaw as you open the tool?', 'The round dial','The inch marks on the beam','The fixed jaw','The slide carries the dial and the moving jaw.']]
// Practice stays on the skill the student missed.
const followBank=[
['A ruler makes two thin plates look the same. How can you compare their thickness?', 'Read each plate with the caliper','Stack the plates and guess','Check the weight of each plate'],
['What should a clean, closed caliper read?', '0.000 inch','0.010 inch','0.100 inch'],
['The slide slips as you lift the tool. What can you tighten to hold it still?', 'The top screw','The small screw under the dial','The pointer'],
['What can you measure with the flat faces on the back?', 'The height between two ledges','The weight of a block','The speed of a wheel'],
['The jaws press dents into a soft part. How should you try again?', 'Use a light touch','Squeeze harder','Tilt the jaws'],
['Which label tells you the row shows inches?', 'in','cm','mm'],
['How far do the jaws open in two full turns of the pointer?', '0.200 inch','0.020 inch','2.000 inches'],
['The edge is just short of the next small mark. Do you count it?', 'No, stop at the last mark reached','Yes, round up to it','Yes, count a whole inch'],
['You just turned the ring to set zero. What should you do next?', 'Lock the ring and check zero again','Leave the ring loose','Move the jaws to 1 inch'],
['The pointer moves 3 small ticks from 0. How much does the dial add?', '0.003 inch','0.030 inch','0.300 inch'],
['You see a speck of dirt between the jaws. What should you do?', 'Clean the jaws and check zero again','Turn the ring with the dirt in place','Ignore it and read the scale'],
['One jaw touches only a corner of the block. What will help?', 'Line up the flat faces and try again','Press harder on the corner','Record the first reading'],
['The tool reads 1.000 inch. What was the size one tick before that?', '0.999 inch','0.990 inch','1.001 inches'],
['The main scale reads 0.700 inch and the dial reads 0. What is the total?', '0.700 inch','0.000 inch','0.070 inch'],
['The beam tilts on the rim of a pocket. How do you fix it?', 'Set the end of the beam flat on the rim','Press down on one corner','Use the outside jaws to reach the bottom'],
['Which part carries the moving jaw and the dial?', 'The slide','The fixed jaw','The ring around the dial']]
const variantHints=[
'Compare each plate with the same fine scale. A ruler may miss the difference.',
'When the jaws touch, the gap is zero.',
'The top screw locks the slide. The lower screw locks the ring.',
'The flat faces touch two ledges at different heights.',
'A tight squeeze can make a soft part look smaller.',
'The lower row shows inches. The other row shows metric units.',
'One turn adds 0.100 inch. Add that amount twice.',
'The edge has to reach a mark before you count it.',
'Lock the ring so the numbers stay in place. Then close the jaws gently and check again.',
'Each small tick adds 0.001 inch. Add that three times.',
'Remove the dirt before you adjust anything.',
'Both jaws should rest flat against the block.',
'Take 0.001 away from 1.000.',
'Add the dial amount to the main scale, even when the dial adds zero.',
'When the end sits flat, the rod can reach straight down.',
'The jaw and dial travel along the beam as a pair.'];
const rand=n=>Math.floor(Math.random()*n), pick=a=>a[rand(a.length)];
function mix(a){a=a.slice();for(let i=a.length-1;i;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const skills={use:'Tool basics',surface:'What to use',part:'Tool parts',dial:'Dial only',beam:'Main scale only',read:'Read both scales',edge:'Near zero on the dial',set:'Set the jaws',fit:'Check the size',inspect:'Measure a part'};
function mc(i,variant=false){
 let [p,a,b,c]=variant?followBank[i]:bank[i];
 return {k:'use',t:'choice',p,a,o:mix([a,b,c]),h:variant?variantHints[i]:bank[i][4],idx:i,variant}
}
function surface(i){let [p,j]=jobs[i];return {k:'surface',t:'choice',p,a:surfaces[j],o:mix(surfaces),h:notes[j],idx:i}}
function part(i,describe=false){
 const p=describe?'Which letter fits this clue? '+purposes[i]:i===3?'Which letter marks both step faces?':'Which letter marks the '+parts[i].toLowerCase()+'?';
 return {k:'part',t:'part',p,a:parts[i],h:purposes[i],idx:i,v:1420,describe}
}
function number(k,v,setting=false){
 let t=setting||k==='set'?'set':'number',m=k==='dial'?'dial':k==='beam'?'beam':'zoom';
 let p=t==='set'?'Set the '+(k==='dial'?'dial':'jaws')+' to '+fmt(v)+' in.':k==='dial'?'How many inches does the dial alone add?':k==='beam'?'What does the main scale read in inches?':'What is the total reading in inches?';
 return {k,t,p,m,v:k==='beam'?v+12+rand(76):v,a:v}
}
function zero(){return {k:'use',t:'zero',p:'The clean jaws are closed. Turn the ring until 0 lines up with the red tip.',v:0,a:0,start:pick([6,-8,12,-5]),h:'Keep the pointer still. Move the printed 0 under the red tip. Use +1 or −1 for small moves.'}}
function fit(v=1240+rand(21)){
 const a=v>=1245&&v<=1255?'Accept':'Reject';
 return {k:'fit',t:'choice',p:'A part must be 1.250 ± 0.005 inches. It measures '+fmt(v)+' inches. Do you accept or reject it?',o:['Accept','Reject'],a,h:'Subtract 0.005 from 1.250 for the smallest size. Add 0.005 for the largest. Both ends count.',v}
}
function wall(inside,thick){
 const outside=inside+2*thick;
 return {k:'fit',t:'number',calc:true,inside,a:thick,p:'A pipe measures '+fmt(outside)+' in across the outside and '+fmt(inside)+' in across the opening. Both walls are equal. How thick is one wall?',h:'Subtract the inside width from the outside width. That gives both walls. Divide by 2 for one wall.'}
}
function peg(v=752,hole=750,changeHole=false){
 const target=changeHole?'peg':'hole',a=changeHole?'Make the hole wider than the peg':'Make the peg narrower than the hole';
 return {k:'fit',t:'choice',peg:v,hole,changeHole,p:'A peg is '+fmt(v)+' in wide. The hole is '+fmt(hole)+' in wide. The '+target+' must stay the same size. How can the peg slide in freely?',a,o:mix([a,changeHole?'Make the hole smaller':'Make the peg wider','Keep both sizes the same']),h:'For a free fit, the hole must be wider than the peg. Check which size you can change.'}
}
const tasks=['Measure the outside diameter of this pipe.','Measure the inside diameter of this pipe.','Measure the depth of this pocket.','Measure the step height between these ledges.'];
function inspect(j,v){return {k:'inspect',t:'inspect',j,p:tasks[j],h:notes[j],a:v,v,m:'zoom'}}
const val=()=>100+rand(4770),edge=()=>100*(1+rand(46))+pick([-3,-2,-1,0,1,2,3,5]);
const related=[3,10,15,0,11,7,9,5,1,6,1,4,13,12,4,2];
function extra(k,old={},round=0){
 switch(k){
 case 'use':if(old.t==='zero'){let z=zero();if(z.start===old.start)z.start=-old.start;return z}
   if(round===0)return mc(old.idx,!old.variant);
   if([1,8,10].includes(old.idx)&&round===1)return zero();
   return mc(related[old.idx],round===1);
 case 'surface':return surface((old.idx+(round%3+1)*4)%12)
 case 'part':return part(old.idx,!old.describe)
 case 'beam':return number(k,100*(1+rand(47)))
 case 'dial':return number(k,old.t==='set'?1+rand(99):rand(100),old.t==='set')
 case 'edge':return number(k,edge())
 case 'fit':if(old.calc)return wall(700+rand(251),80+rand(121));
   if(old.peg)return peg(710+rand(40),700,round%2===0?!old.changeHole:old.changeHole);
   return fit()
 case 'inspect':return inspect(old.j,300+rand(1800))
 default:return number(k,val())
 }
}
function uniqueValues(initial,total,draw){
 const out=initial.slice();
 while(out.length<total){const v=draw();if(!out.includes(v))out.push(v)}
 return out
}
function build(l){
switch(l){
case 0:return [...[0,1,2,3,4].map(i=>mc(i)),zero()]
case 1:return [...mix([0,1,2,3,4,5,6,7]).map(i=>part(i)),...mix([0,1,2,3]).map(surface)]
case 2:return uniqueValues([10,25,37,4,98,50,1+rand(3),90+rand(8)],10,()=>1+rand(99)).map((v,i)=>number('dial',v,[3,5,8,9].includes(i)))
case 3:return [...[5,6,7,9].map(i=>mc(i)),...uniqueValues([300,1700,2000,3900,4100],6,()=>100*(1+rand(48))).map(v=>number('beam',v))]
case 4:return uniqueValues([1437,264,1209,730,2368,2050],12,val).map((v,i)=>number([4,7,10].includes(i)?'set':'read',v))
case 5:return [mc(10),mc(11),mc(13),...[1005,1098,999,1001,2300].map((v,i)=>errorCheck(v,[1050,1198,1099,1010,2003][i]))]
case 6:return [inspect(0,1250),inspect(1,950),wall(950,150),inspect(2,643),inspect(3,325),peg(),fit(1245),fit(1257)]
case 7:{
 const used=new Set(),items=[];
 const next=draw=>{let v;do{v=draw()}while(used.has(v));used.add(v);return v};
 for(let i=0;i<8;i++){
  let v=next(i<2?edge:i===2?()=>1000+rand(4)*1000+rand(10):i===3?()=>101+rand(850):val);
  items.push({...number(i<3?'edge':'read',v),critical:true})
 }
 let j=rand(4);
 return mix([...items,mc(pick([1,4,8,10,11,14])),surface(j+rand(3)*4),surface((j+1)%4+rand(3)*4),number('set',next(val)),number('set',next(edge)),fit(),inspect((j+2)%4,next(()=>300+rand(1400)))])
}
}}
function errorCheck(v,wrong){return {...number('edge',v),wrongValue:wrong,p:'A classmate wrote '+fmt(wrong)+' in. Read the tool and enter the correct size in inches.'}}

// Keep each existing target, stage and result when a saved attempt uses older wording.
function updateQuestion(q){
 let next;
 if(q.t==='zero')next={...zero(),start:q.start};
 else if(q.k==='use')next=mc(q.idx);
 else if(q.k==='surface')next=surface(q.idx);
 else if(q.k==='part')next=part(q.idx,!!q.follow);
 else if(q.t==='inspect')next=inspect(q.j,q.v);
 else if(q.k==='fit'){
  const nums=(q.p.match(/\d+\.\d+/g)||[]).map(parseIn);
  if(q.t==='number')next=wall(nums[1],q.a);
  else if(q.v!=null)next=fit(q.v);
  else next=peg(nums[0],nums[1],q.a==='Increase hole diameter');
 }else if(q.p.startsWith('A classmate'))next=errorCheck(q.a,parseIn(q.p.match(/\d+\.\d+/)[0]));
 else next={...number(q.k,q.a,q.t==='set'),v:q.v};
 return {...q,...next}
}
