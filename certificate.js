function certificate(){
if(s.level!==8)return;
nav('cert');app.innerHTML=`<section class="panel finish">${icon('award',64)}<div class="tag">All 8 levels complete</div><h2>You passed the Dial Caliper Lab!</h2><p>You earned <b>${s.score}/${s.examTotal||15}</b>, including all 8 required readings. ${s.examTotal===totalQuestions?`You set ${s.jawScore} of ${EXAM.challenges} jaw challenges correctly.`:""} Type your first and last name. Check the spelling, then choose Download PDF.</p>
<label class="field">Name on certificate<input type="text" maxlength="72" id="student" autocomplete="off" spellcheck="false" placeholder="First and last name"></label>
${btn('Download PDF','downloadPDF()')}<p role="status" id="pdfStatus" class="small">Your name is used only to make the PDF on this device.</p>
<p>In Google Classroom, open your assignment for this lab. Choose Add or create, then File. Attach your PDF and choose Turn in.</p><a href="https://classroom.google.com/" target="_blank" rel="noopener noreferrer">Open Google Classroom</a><hr style="border:0;border-top:1px solid #dce3eb;margin:25px 0">${btn('Try another challenge','free();challenge()','secondary')} ${btn('Back to training','home()','plain')}</section>`;
$('student').onkeydown=e=>{if(e.key==='Enter')downloadPDF()}
}
// Create a single-page US Letter landscape PDF locally. Canvas preserves Unicode names.
function imagePDF(jpg,w,h){
let parts=[],len=0,offsets=[],enc=new TextEncoder();
function add(p){let b=typeof p==='string'?enc.encode(p):p;parts.push(b);len+=b.length}
function obj(n,p){offsets[n]=len;add(n+' 0 obj\n'+p+'\nendobj\n')}
add('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 792 612] /Resources << /XObject << /Photo 5 0 R >> >> /Contents 4 0 R >>');
let stream='q 792 0 0 612 0 0 cm /Photo Do Q\n';obj(4,'<< /Length '+stream.length+' >>\nstream\n'+stream+'endstream');
offsets[5]=len;add('5 0 obj\n<< /Type /XObject /Subtype /Image /Width '+w+' /Height '+h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.length+' >>\nstream\n');add(jpg);add('\nendstream\nendobj\n');
let pointer=len;add('xref\n0 6\n0000000000 65535 f \n');for(let i=1;i<=5;i++)add(String(offsets[i]).padStart(10,'0')+' 00000 n \n');
add('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+pointer+'\n%%EOF\n');return new Blob(parts,{type:'application/pdf'})
}
function downloadPDF(){
let name=$('student').value.trim().replace(/\s+/g,' ');if(!name){$('pdfStatus').textContent='Enter your name first.';return}
let cv=document.createElement('canvas');cv.width=2376;cv.height=1836;let c=cv.getContext('2d');
c.scale(3,3);let navy='#142a42',red='#c0253b',slate='#49617b';
c.fillStyle='white';c.fillRect(0,0,792,612);c.strokeStyle=navy;c.lineWidth=4;c.strokeRect(19,19,754,574);c.strokeStyle='#94a9bf';c.lineWidth=1;c.strokeRect(27,27,738,558);
function line(str,y,size,color=navy,weight=500,font='Arial'){c.textAlign='center';c.fillStyle=color;c.font=weight+' '+size+'px '+font;c.fillText(str,396,y,683)}
line('INTRODUCTION TO ENGINEERING DESIGN',68,12,slate,700);
c.save();c.translate(396,135);c.strokeStyle=navy;c.lineWidth=1.4;c.beginPath();c.arc(0,0,42,0,2*Math.PI);c.stroke();for(let i=0;i<100;i++){c.beginPath();c.moveTo(0,-38);c.lineTo(0,i%10?-34:-29);c.stroke();c.rotate(Math.PI/50)}c.rotate(1.03);c.lineWidth=3;c.strokeStyle=red;c.beginPath();c.moveTo(0,7);c.lineTo(0,-32);c.stroke();c.restore();
line('DIAL CALIPER LAB',207,14,red,700);line('Certificate of Achievement',254,38,navy,700,'Georgia');line('This certifies that',292,16,slate);
line(name,354,40,navy,600,'Georgia');c.fillStyle='#bbc8d3';c.fillRect(118,374,556,1);
line('passed the online test on using a manual dial caliper',410,18);line('and reading measurements to the nearest 0.001 inch.',435,18);
line('EXAM   '+s.score+' / '+(s.examTotal||15)+'       •       REQUIRED READINGS   8 / 8'+(s.examTotal===totalQuestions?'       •       JAW CHALLENGES   '+s.jawScore+' / '+EXAM.challenges:''),498,14,red,700);
line('Completed '+s.date,552,14,slate);
const jpg=Uint8Array.from(atob(cv.toDataURL('image/jpeg',.96).split(',')[1]),a=>a.charCodeAt(0));
let url=URL.createObjectURL(imagePDF(jpg,cv.width,cv.height)),a=document.createElement('a');a.href=url;a.download='Dial-Caliper-Certificate.pdf';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),45000);
$('student').value='';$('pdfStatus').textContent='Look for Dial-Caliper-Certificate.pdf in Downloads. You can enter your name again for another copy.'
}
