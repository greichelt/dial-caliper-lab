const levels=[
['Meet the caliper','Learn what the tool measures and how to check zero.',9,'video'],
['Choose the right surfaces','Explore the parts and measure four different ways.',6,'tool'],
['Read the dial','Count thousandths and set the pointer.',6,'dial'],
['Read the main scale','Find whole inches and completed tenths.',8,'scale'],
['Put it all together','Read the complete tool and set the jaws.',9,'move'],
['Spot the error','Catch a missed zero, a rollover or a tilted part.',5,'search'],
['Inspect a part','Check dimensions, fit and design limits.',7,'cube'],
['Certification exam','Show what you can do without hints.',10,'award']
]
const videos={0:['yy0dRXkUF94','Dial Caliper 101','AJAC · Advanced Manufacturing Apprenticeships'],3:['7TV90CDS3f0','How Do You Read Measurements Taken With Dial Calipers?','Travers Tool Co.']};
const lessons=[
['Why use a caliper?','A ruler can make two parts look identical. A caliper lets you see differences as small as one thousandth of an inch on this dial. Watch how the measuring surfaces touch the part.','Start with clean jaws. Close them gently and check for zero. If needed, loosen the bezel lock, turn the dial face to align zero with the pointer, lock it and check again.'],
['Which surfaces touch the part?','Study the highlighted surfaces. Try all four tabs. Match the direction of contact to what you need to measure.','Keep the tool square. Use light contact so the jaws do not squeeze or tilt the part. The top screw locks the slide. The small lower screw locks the rotating dial face.'],
['One tick at a time','Start at 0 and count clockwise. Each small mark adds 0.001 inch. The long mark labeled 20 means 0.020 inch. Seven more marks give 0.027 inch.','A full turn adds 0.100 inch. The pointer returns to zero and the main scale advances one tenth. Follow the long end of the needle to its red tip.'],
['Where does the slide start?','Follow the bottom row marked in. The top row is metric. Find the left edge of the moving slide next to the dial. Read the last whole inch, then count completed tenths.','If the edge is past 1 and four more divisions, the scale contributes 1.400 inches. Ignore the unfinished space before the fifth division.'],
['Combine both readings','The bottom scale supplies whole inches and tenths. The pointer supplies the last two digits. Write three places after the decimal, even when one is zero.','Use the slider to move quickly. Use the fine controls or the arrow keys to move by one thousandth. Choose Magnify for separate, larger views of the dial and inch scale.'],
['Watch the pointer cross zero','Move the slider in small steps. At 1.099, the pointer is one tick short of a turn. At 1.100, it points at zero and the main scale has advanced.','Check the reference edge whenever the pointer is near 0. A zero on the dial only means zero extra thousandths.'],
['Will the parts fit?','Select the surfaces first, then bring them into contact with the highlighted dimension. Read the tool to make your decision.','A tolerance is the allowed variation. For 1.250 ± 0.005 inches, accept every value from 1.245 through 1.255, including both limits.'],
['Ready for certification?','Complete 15 questions with no hints. You need at least 14 correct, including all eight full caliper readings. You can zoom in at any time.','Work at your own pace. Each answer is final when you submit. If you miss the target, practice only the skills you missed before trying a fresh exam.']
]
const surfaces=['Outside jaws','Inside jaws','Depth rod','Step faces'];
const notes=['Close the large lower jaws gently around the outside of a part.','Open the small upper jaws inside a hole or slot until both outer edges touch.','Rest the end of the beam flat on the rim. Extend the thin rod to the bottom.','Use the two flat shoulders on the back of the caliper. Rest the fixed face on one ledge and slide the other face against the second ledge.'];
const keys=['outside','inside','depth','step'];
const jobs=[
['Measure the thickness of a wooden block.',0],['Find the opening diameter of a pipe.',1],['Find how far a drill went into a block.',2],['Which surfaces measure the height difference between two exposed ledges on a plate?',3],
['Measure across the outside of a bolt shaft.',0],['Find the width of a slot in a bracket.',1],['Measure from the rim to the floor of a pocket.',2],['Which pair of faces rests against a raised shoulder and the lower surface beside it?',3],
['Measure the full width of a plastic brick.',0],['Find the diameter of the hole in a washer.',1],['Check the distance from the top of a cap to its inside floor.',2],['Measure the offset of two parallel ledges from the back of the caliper.',3]]
const parts=['Outside jaws','Inside jaws','Depth rod','Step faces','Reference edge','Dial','Slide lock','Thumb wheel'];
const purposes=[...notes,'Read the last completed mark here on the lower inch scale.','Use the long pointer here to count thousandths.','Tighten this upper screw to hold the slide in place.','Roll this wheel under the beam to move the slide smoothly.'];
const bank=[
['What advantage does this tool give you over a classroom ruler?','Read fine differences in thickness','Measure a much longer distance','Record data automatically','Each small dial mark represents one thousandth of an inch.'],
['What should you check before the first measurement?','Clean, gently closed jaws read zero','The jaws are fully open','The slide is locked open','Clean the measuring faces and check zero before touching the part.'],
['Which part holds the slide still while you read?','The slide lock','The depth rod','The dial pointer','The upper screw stops the slide from moving.'],
['How many types of measurement did you learn?','Four','Two','Three','Think of outside, inside, depth and step measurements.'],
['How should you hold a part between the jaws?','Square with light, even contact','At an angle to see more of it','As tightly as possible','Tilting or squeezing the part changes the reading.'],
['Which scale gives whole inches on our tool?','The lower beam scale','The upper metric scale','The circular dial','Use the row labeled in.'],
['What does one full turn add on this caliper?','0.100 inch','1.000 inch','0.010 inch','There are 100 dial divisions of 0.001 inch each.'],
['Which mark counts on the beam?','Last graduation reached by the edge','Next graduation to the right','Nearest whole inch','Count only completed whole inches and tenths.'],
['Which action changes the zero alignment?','Turning the unlocked bezel','Tightening the slide lock','Opening the jaws wider','The bezel turns the printed scale around the pointer.'],
['What does one small dial tick add?','0.001 inch','0.100 inch','0.010 inch','One turn is a tenth, divided into 100 equal parts.'],
['The pointer misses zero with the jaws closed. What comes first?','Check for dirt and close again','Subtract a tenth from every reading','Push the jaws together harder','Check the contact surfaces before adjusting the bezel.'],
['Two readings disagree. The jaws look tilted. What should you do?','Square the jaws and repeat gently','Average the two readings','Keep the larger result','The contact faces should lie flat against the part.'],
['Which reading comes immediately after 0.999 inch?','1.000 inch','0.900 inch','1.100 inches','One more thousandth completes a whole inch.'],
['The pointer is at zero with the jaws open. What does that mean?','Read the beam with no extra thousandths','The distance must be zero','The tool is broken','The pointer starts over at every completed tenth.'],
['How do you keep the depth reading square?','Rest the beam end flat on the rim','Hook a lower jaw on the rim','Rest only the tip on the rim','Keep the end face flush while extending the rod.'],
['Which part moves as you open the jaws?','The slider and dial together','Only the printed beam scale','The fixed jaw','The slider carries the moving jaws, reference edge and dial.']]
const rand=n=>Math.floor(Math.random()*n), pick=a=>a[rand(a.length)];
function mix(a){a=a.slice();for(let i=a.length-1;i;i--){let j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const skills={use:'Tool setup',surface:'Measuring surfaces',part:'Tool parts',dial:'Dial divisions',beam:'Whole inches and tenths',read:'Combined readings',edge:'Near-zero readings',set:'Setting the jaws',fit:'Fit and tolerance',inspect:'Part inspection'};
function mc(i){let [p,a,b,c,h]=bank[i];return {k:'use',t:'choice',p,a,o:mix([a,b,c]),h,idx:i}}
function surface(i){let [p,j]=jobs[i];return {k:'surface',t:'choice',p,a:surfaces[j],o:mix(surfaces),h:notes[j],idx:i}}
function part(i){return {k:'part',t:'part',p:'Select the '+parts[i].toLowerCase()+'.',a:parts[i],h:purposes[i],idx:i,v:1420}}
function number(k,v,setting=false){
let t=setting||k==='set'?'set':'number',m=k==='dial'?'dial':k==='beam'?'beam':'zoom';
let p=t==='set'?'Set the '+(k==='dial'?'pointer':'caliper')+' to '+fmt(v)+' in.':k==='dial'?'How much does the dial add?':k==='beam'?'What is the last completed inch-scale value?':'What is the complete measurement?';
return {k,t,p,m,v:k==='beam'?v+12+rand(76):v,a:v}}
function zero(){return {k:'use',t:'zero',p:'The clean jaws are closed. Adjust the unlocked bezel until the tool reads zero.',v:0,a:0,start:pick([6,-8,12,-5]),h:'Turn the printed zero toward the long end of the pointer. Then check the alignment.'}}
function fit(v=1240+rand(21)){return {k:'fit',t:'choice',p:'The print calls for 1.250 ± 0.005 in. Does a part measuring '+fmt(v)+' in pass?',o:['Accept','Reject'],a:Math.abs(v-1250)<=5?'Accept':'Reject',h:'Subtract and add 0.005 to find both limits. Values on the limits count.',v}}
function inspect(j,v){return {k:'inspect',t:'inspect',j,p:['Find the outside diameter of this pipe.','Measure the inside diameter of this pipe.','Measure the depth of the machined pocket.','Find the step height on this plate.'][j],h:notes[j],a:v,v,m:'zoom'}}
const val=()=>100+rand(4770),edge=()=>100*(1+rand(46))+pick([-3,-2,-1,0,1,2,3,5]);
function extra(k,old={}){
switch(k){
case 'use':if(old.t==='zero')return zero();return mc(pick(([5,6,7,9,12,13].includes(old.idx)?[5,6,7,9,12,13]:[0,1,2,3,4,8,10,11,14,15]).filter(x=>x!==old.idx)))
case 'surface':return surface((old.idx+pick([4,8]))%12)
case 'part':{let q=part(old.idx??rand(8));q.p='Which part matches this description? '+purposes[q.idx];return q}
case 'beam':return number(k,100*(1+rand(47)))
case 'dial':return number(k,rand(100),old.t==='set')
case 'edge':return number(k,edge())
case 'fit':if(old.a===150||old.calc){let thick=80+rand(121),inside=700+rand(251);return {k,t:'number',calc:true,a:thick,p:'A pipe has an outside diameter of '+fmt(inside+2*thick)+' in and an inside diameter of '+fmt(inside)+' in. How thick is one wall?',h:'Subtract the inside diameter from the outside diameter and divide by two.'}}
if(old.o?.includes('Make the peg smaller'))return {k,t:'choice',p:'A '+fmt(710+rand(40))+' in peg needs to slide into a 0.700 in hole. What change helps?',a:'Increase hole diameter',o:mix(['Increase hole diameter','Increase peg diameter','Keep both dimensions']),h:'The opening must be larger than the peg.'};return fit()
case 'inspect':return inspect(old.j??rand(4),300+rand(1800))
default:return number(k,val())}}
function build(l){
switch(l){
case 0:return [...[0,1,2,3,4].map(mc),zero()]
case 1:return [...mix([0,1,2,3,4,5,6,7]).map(part),...mix([0,1,2,3]).map(surface)]
case 2:return [10,25,37,4,98,50,1+rand(8),90+rand(10),rand(100),rand(100)].map((v,i)=>number('dial',v,[3,5,8,9].includes(i)))
case 3:return [...[5,6,7,9].map(mc),...[300,1700,2000,3900,4100,100*(1+rand(48))].map(v=>number('beam',v))]
case 4:return [1437,264,1209,730,2368,2050,val(),val(),val(),val(),val(),val()].map((v,i)=>number([4,7,10].includes(i)?'set':'read',v))
case 5:return [mc(10),mc(11),mc(13),...[1005,1098,999,1001,2300].map((v,i)=>({...number('edge',v),p:'A classmate wrote '+fmt([1050,1198,1099,1010,2003][i])+' in. Enter the correct reading.'}))]
case 6:return [inspect(0,1250),inspect(1,950),{t:'number',k:'fit',p:'The pipe is 1.250 in across the outside and 0.950 in across the opening. How thick is one wall?',a:150,h:'The difference includes two walls. Divide the difference by two.'},inspect(2,643),inspect(3,325),{t:'choice',k:'fit',p:'A 0.752 in printed peg needs to slide into a 0.750 in hole. What should change?',a:'Make the peg smaller',o:['Make the peg smaller','Make the hole smaller','Keep both dimensions'],h:'For clearance, the opening must be larger than the peg.'},fit(1245),fit(1257)]
case 7:{let seen=new Set(),reads=[];for(let i=0;i<8;i++){let v;do{v=i<2?edge():i===2?1000+rand(4)*1000+rand(10):i===3?101+rand(850):val()}while(seen.has(v));seen.add(v);reads.push({...number(i<3?'edge':'read',v),critical:true})}
let j=rand(4);return mix([...reads,mc(pick([1,4,8,10,11,14])),surface(j+rand(3)*4),surface((j+1)%4+rand(3)*4),number('set',val()),number('set',edge()),fit(),inspect((j+2)%4,300+rand(1400))])}}
}
