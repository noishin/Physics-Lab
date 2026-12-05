const $ = (id) => document.getElementById(id);
const fmt = (n, digits=5) => Number(n).toLocaleString('fa-IR',{maximumFractionDigits:digits});
const num = (id) => Number($(id).value);
const validPositive = (v) => Number.isFinite(v) && v > 0;
$('year').textContent = new Date().getFullYear();

// Mobile navigation and theme
$('menuToggle').addEventListener('click', () => $('mainNav').classList.toggle('open'));
document.querySelectorAll('#mainNav a').forEach(a => a.addEventListener('click', () => $('mainNav').classList.remove('open')));
$('themeToggle').addEventListener('click', () => {
  document.body.classList.toggle('light');
  $('themeToggle').textContent = document.body.classList.contains('light') ? '☾' : '☼';
});

// Calculation tabs
document.querySelectorAll('.tool-tab').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.tool-tab').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tool-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active'); $(btn.dataset.tab).classList.add('active');
}));

$('calcError').addEventListener('click', () => {
  const x = num('measuredValue'), e = num('absoluteError');
  if (!Number.isFinite(x) || x === 0 || !Number.isFinite(e) || e < 0) {
    $('errorResult').textContent = 'لطفاً مقدار اندازه‌گیری‌شده غیرصفر و خطای مطلق نامنفی وارد کن.'; return;
  }
  const rel = e / Math.abs(x);
  $('errorResult').innerHTML = `خطای مطلق تخمینی: <strong>${fmt(e)}</strong><br>خطای نسبی: <strong>${fmt(rel)}</strong><br>درصد خطای نسبی: <strong>${fmt(rel*100,3)}٪</strong>`;
});
$('calcPendulum').addEventListener('click', () => {
  const L=num('pendLength'), t=num('pendTime'), N=num('pendCount');
  if (!validPositive(L) || !validPositive(t) || !Number.isInteger(N) || N<1) {
    $('pendulumResult').textContent='طول، زمان و تعداد نوسان معتبر وارد کن. واحدها باید متر، ثانیه و عدد صحیح باشند.'; return;
  }
  const T=t/N, g=4*Math.PI*Math.PI*L/(T*T);
  $('pendulumResult').innerHTML=`دوره تناوب: <strong>${fmt(T)} s</strong><br>شتاب گرانش محاسبه‌شده: <strong>${fmt(g)} m/s²</strong><br><small>بر اساس T = t/N و رابطه آونگ ساده.</small>`;
});
$('calcHooke').addEventListener('click', () => {
  const m=num('springMass'), x=num('springExtension'), g=num('springGravity');
  if (!validPositive(m) || !validPositive(x) || !validPositive(g)) {
    $('hookeResult').textContent='جرم، افزایش طول و شتاب گرانش باید مقادیر مثبت باشند.'; return;
  }
  $('hookeResult').innerHTML=`وزن واردشده: <strong>${fmt(m*g)} N</strong><br>ثابت فنر: <strong>${fmt(m*g/x)} N/m</strong><br><small>با فرض تعادل و استفاده از mg = kx.</small>`;
});

// Experiment detail dialogs
const experimentDetails = {
  pendulum: `<div class="dialog-content"><span class="eyebrow">آزمایش شماره ۲ · صفحه ۲۷</span><h2>آونگ ساده</h2><h4>مقدمه و هدف</h4><p>در دستورکار، آونگ ساده به‌صورت نقطه مادی سنگینی معرفی می‌شود که به ریسمانی بی‌وزن متصل و از نقطه‌ای ثابت آویزان است. هدف آزمایش، بررسی حرکت آونگ و تحقیق رابطه دوره تناوب و اندازه‌گیری شتاب گرانش است.</p><h4>رابطه‌های اصلی</h4><div class="formula">T = 2π √(L / g)</div><p>برای نوسان‌های کم‌دامنه، دستورکار شرط θ &lt; ۶ درجه را بیان می‌کند و نتیجه می‌گیرد که دوره به دامنه (در این محدوده)، جنس و جرم آونگ وابسته نیست؛ با جذر طول نسبت مستقیم و با جذر شتاب گرانش نسبت عکس دارد.</p><h4>وسایل مورد نیاز</h4><p>پایه و گیره، سه گلوله با جرم‌ها و جنس‌های مختلف، نخ سبک و کرونومتر (یا زمان‌سنج دیجیتال).</p><h4>بخشی از روش آزمایش</h4><p>در بخش بررسی دامنه، طول آونگ ۸۰ سانتی‌متر در نظر گرفته می‌شود. گلوله به اندازه‌های ۸، ۶ و ۳۰ سانتی‌متر منحرف و رها می‌شود و زمان ۲۰ نوسان کامل اندازه‌گیری می‌شود. این مقادیر، دستور اجرای آزمایش‌اند و داده اندازه‌گیری‌شده محسوب نمی‌شوند.</p><a class="btn btn-primary" href="#calculators" onclick="document.getElementById('experimentDialog').close()">رفتن به محاسبه‌گر آونگ</a></div>`,
  hooke: `<div class="dialog-content"><span class="eyebrow">آزمایش شماره ۳ · صفحه ۳۴</span><h2>قانون هوک و حرکت نوسانی ساده</h2><h4>منظور آزمایش</h4><p>بررسی چگونگی افزایش طول فنر و اندازه‌گیری دوره آن، هنگامی که به انتهای فنر وزنه‌ای آویخته شده است.</p><h4>قانون هوک</h4><div class="formula">F = −kx</div><p>در این رابطه، x افزایش طول فنر در اثر نیرو و k ثابت کشسانی فنر است. علامت منفی نشان‌دهنده خلاف‌جهت بودن نیروی بازگرداننده و جابه‌جایی است.</p><h4>حالت تعادل</h4><div class="formula">mg = kb &nbsp; ⇒ &nbsp; k = mg / b</div><p>در حالت سکون وزنه، نیروی وزن و نیروی فنر همدیگر را خنثی می‌کنند. برای محاسبه ثابت فنر، جرم را بر حسب کیلوگرم و افزایش طول را بر حسب متر وارد کن.</p><h4>یادآوری</h4><p>رابطه دوره نوسان جرم و فنر از مدل حرکت نوسانی ساده به‌دست می‌آید: T = 2π√(m/k). این رابطه از قانون هوک و معادله حرکت نوسانی نتیجه می‌شود.</p><a class="btn btn-primary" href="#calculators" onclick="document.getElementById('experimentDialog').close()">رفتن به محاسبه‌گر قانون هوک</a></div>`
};
document.querySelectorAll('[data-open]').forEach(btn => btn.addEventListener('click', () => {
  $('dialogContent').innerHTML = experimentDetails[btn.dataset.open];
  $('experimentDialog').showModal();
}));
$('closeDialog').addEventListener('click', () => $('experimentDialog').close());
$('experimentDialog').addEventListener('click', e => { if(e.target === $('experimentDialog')) $('experimentDialog').close(); });

// Graph drawing and linear regression
let graphData = [];
function drawAxes(points, fit, xName, yName) {
  const canvas=$('labChart'), ctx=canvas.getContext('2d');
  const W=canvas.width,H=canvas.height, pad={l:75,r:28,t:25,b:65};
  ctx.clearRect(0,0,W,H);
  const xs=points.map(p=>p.x), ys=points.map(p=>p.y);
  let xmin=Math.min(...xs), xmax=Math.max(...xs), ymin=Math.min(...ys), ymax=Math.max(...ys);
  if(xmin===xmax){xmin-=1;xmax+=1;} if(ymin===ymax){ymin-=1;ymax+=1;}
  const dx=(xmax-xmin)*.12, dy=(ymax-ymin)*.15; xmin-=dx;xmax+=dx;ymin-=dy;ymax+=dy;
  const X=x=>pad.l+(x-xmin)/(xmax-xmin)*(W-pad.l-pad.r);
  const Y=y=>H-pad.b-(y-ymin)/(ymax-ymin)*(H-pad.t-pad.b);
  const light=document.body.classList.contains('light');
  const grid=light?'#d8e3ee':'#29415b', text=light?'#52677e':'#9bb0c9';
  ctx.lineWidth=1;ctx.strokeStyle=grid;ctx.fillStyle=text;ctx.font='15px Vazirmatn, sans-serif';
  for(let i=0;i<=5;i++){
    const y=pad.t+i*(H-pad.t-pad.b)/5;ctx.beginPath();ctx.moveTo(pad.l,y);ctx.lineTo(W-pad.r,y);ctx.stroke();
    const val=ymax-i*(ymax-ymin)/5;ctx.textAlign='right';ctx.fillText(Number(val.toPrecision(3)).toString(),pad.l-10,y+5);
    const x=pad.l+i*(W-pad.l-pad.r)/5;ctx.beginPath();ctx.moveTo(x,pad.t);ctx.lineTo(x,H-pad.b);ctx.stroke();
    const xv=xmin+i*(xmax-xmin)/5;ctx.textAlign='center';ctx.fillText(Number(xv.toPrecision(3)).toString(),x,H-pad.b+25);
  }
  ctx.strokeStyle=text;ctx.beginPath();ctx.moveTo(pad.l,pad.t);ctx.lineTo(pad.l,H-pad.b);ctx.lineTo(W-pad.r,H-pad.b);ctx.stroke();
  ctx.fillStyle=text;ctx.textAlign='center';ctx.font='16px Vazirmatn, sans-serif';ctx.fillText(xName,W/2,H-12);
  ctx.save();ctx.translate(20,H/2);ctx.rotate(-Math.PI/2);ctx.fillText(yName,0,0);ctx.restore();
  if(fit){ctx.strokeStyle='#e5bd71';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(X(xmin),Y(fit.a*xmin+fit.b));ctx.lineTo(X(xmax),Y(fit.a*xmax+fit.b));ctx.stroke();}
  points.forEach(p=>{ctx.beginPath();ctx.arc(X(p.x),Y(p.y),7,0,Math.PI*2);ctx.fillStyle='#4cc5e8';ctx.fill();ctx.strokeStyle=light?'#fff':'#0b1c32';ctx.lineWidth=2;ctx.stroke();});
}
$('drawGraph').addEventListener('click', () => {
  const lines=$('dataPoints').value.trim().split(/\n+/).filter(Boolean);
  const pts=[];
  for(const line of lines){
    const vals=line.split(/[;,،\s]+/).filter(Boolean).map(Number);
    if(vals.length!==2 || !vals.every(Number.isFinite)){ $('graphResult').textContent=`قالب داده نامعتبر است: «${line}». هر سطر باید شامل دو عدد x و y باشد.`;return; }
    pts.push({x:vals[0],y:vals[1]});
  }
  if(pts.length<2){$('graphResult').textContent='برای رسم نمودار حداقل دو زوج‌داده وارد کن.';return;}
  const n=pts.length, sx=pts.reduce((s,p)=>s+p.x,0), sy=pts.reduce((s,p)=>s+p.y,0);
  const sxx=pts.reduce((s,p)=>s+p.x*p.x,0), sxy=pts.reduce((s,p)=>s+p.x*p.y,0);
  const den=n*sxx-sx*sx;
  if(Math.abs(den)<1e-12){$('graphResult').textContent='همه مقادیر x یکسان‌اند؛ خط برازش y بر حسب x محاسبه نمی‌شود.';return;}
  const a=(n*sxy-sx*sy)/den, b=(sy-a*sx)/n;
  const r2Den=pts.reduce((s,p)=>s+(p.y-sy/n)**2,0);
  const r2=r2Den===0?1:1-pts.reduce((s,p)=>s+(p.y-(a*p.x+b))**2,0)/r2Den;
  graphData=pts;drawAxes(pts,{a,b},$('xLabel').value||'x',$('yLabel').value||'y');
  $('graphResult').innerHTML=`تعداد نقاط: <strong>${fmt(n,0)}</strong><br>معادله خط برازش: <strong dir="ltr">y = ${fmt(a)}x ${b<0?'−':'+'} ${fmt(Math.abs(b))}</strong><br>ضریب تعیین R²: <strong>${fmt(r2)}</strong>`;
});
$('clearGraph').addEventListener('click',()=>{$('dataPoints').value='';$('graphResult').textContent='نمودار پاک شد.';const c=$('labChart').getContext('2d');c.clearRect(0,0,900,520);});

// Quiz
const questions=[
 {q:'طبق دستورکار، برای معتبر بودن تقریب sin θ ≈ θ در آونگ ساده، زاویه باید در چه محدوده‌ای باشد؟',o:['کمتر از ۶ درجه','بیشتر از ۳۰ درجه','برابر ۹۰ درجه','بدون محدودیت'],a:0,why:'دستورکار شرط θ < ۶° را ذکر می‌کند و زاویه را بر حسب رادیان در تقریب sinθ ≈ θ در نظر می‌گیرد.'},
 {q:'در رابطه قانون هوک F = −kx، نماد k نشان‌دهنده چیست؟',o:['جرم وزنه','ثابت کشسانی فنر','شتاب گرانش','دوره تناوب'],a:1,why:'در دستورکار، k ثابت کشسانی فنر معرفی شده است.'},
 {q:'طبق دستورکار، دوره تناوب آونگ ساده با جذر طول آونگ چه رابطه‌ای دارد؟',o:['نسبت عکس','هیچ رابطه‌ای ندارد','نسبت مستقیم','رابطه درجه دوم مستقیم'],a:2,why:'دستورکار نتیجه می‌گیرد که دوره نوسان با جذر طول آونگ نسبت مستقیم دارد.'},
 {q:'واحد ثابت فنر k در دستگاه SI، با نیرو بر حسب نیوتون و تغییر طول بر حسب متر، چیست؟',o:['N/m','N·m','kg/m','m/s'],a:0,why:'از k = F/x، واحد ثابت فنر نیوتون بر متر است.'},
 {q:'کدام مورد در دستورکار به‌عنوان یکی از عوامل جلوگیری‌کننده از اندازه‌گیری کاملاً دقیق نام برده شده است؟',o:['فقط رنگ وسیله','فقط زمان روز','وسیله اندازه‌گیری، آزمایشگر و عوامل محیطی','فقط تعداد صفحات گزارش'],a:2,why:'در بخش خطا، ابزار اندازه‌گیری، شخص آزمایشگر و عوامل محیطی به‌عنوان عوامل مؤثر ذکر شده‌اند.'}
];
let qIndex=0, score=0, answered=false;
function renderQuestion(){
 const q=questions[qIndex];answered=false;
 $('questionNumber').textContent=`پرسش ${fmt(qIndex+1,0)} از ${fmt(questions.length,0)}`;
 $('quizProgress').style.width=`${(qIndex+1)/questions.length*100}%`;
 $('questionText').textContent=q.q;$('quizFeedback').textContent='';
 $('nextQuestion').disabled=true;$('nextQuestion').textContent=qIndex===questions.length-1?'نمایش نتیجه':'پرسش بعدی ←';
 $('answerOptions').innerHTML='';
 q.o.forEach((opt,i)=>{const b=document.createElement('button');b.className='answer';b.textContent=String.fromCharCode(1575+i)+') '+opt;b.addEventListener('click',()=>chooseAnswer(i));$('answerOptions').appendChild(b);});
}
function chooseAnswer(i){
 if(answered)return;answered=true;const q=questions[qIndex];const buttons=[...$('answerOptions').children];
 buttons.forEach((b,j)=>{b.disabled=true;if(j===q.a)b.classList.add('correct');if(j===i&&i!==q.a)b.classList.add('wrong');});
 if(i===q.a)score++;
 $('quizFeedback').textContent=(i===q.a?'آفرین، پاسخ درست است. ':'این گزینه درست نیست. ')+q.why;
 $('nextQuestion').disabled=false;
}
$('nextQuestion').addEventListener('click',()=>{
 if(!answered)return;
 if(qIndex<questions.length-1){qIndex++;renderQuestion();}
 else{$('questionText').textContent=`آزمون تمام شد؛ ${fmt(score,0)} پاسخ درست از ${fmt(questions.length,0)}.`;$('answerOptions').innerHTML='';$('quizFeedback').textContent=score===questions.length?'عالی بود! همه پرسش‌ها را درست پاسخ دادی.':'برای تثبیت مطالب، بخش آزمایش‌ها را دوباره مرور کن.';$('nextQuestion').disabled=true;$('nextQuestion').textContent='پایان آزمون';}
});
$('restartQuiz').addEventListener('click',()=>{qIndex=0;score=0;renderQuestion();});
renderQuestion();

// Report preview and print
$('reportForm').addEventListener('submit',e=>{
 e.preventDefault();const d=Object.fromEntries(new FormData(e.target).entries());
 const fields=[['هدف آزمایش',d.goal],['وسایل مورد نیاز',d.equipment],['روش انجام آزمایش',d.method],['داده‌ها و محاسبات',d.data],['نتیجه‌گیری و منابع خطا',d.conclusion]];
 const esc=s=>String(s||'—').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 $('reportPreview').innerHTML=`<div class="preview-watermark">LAB / REPORT</div><span class="eyebrow">پیش‌نویس گزارش آزمایشگاه فیزیک ۱</span><h3>${esc(d.title)}</h3><p>نام: ${esc(d.student)}　 |　 تاریخ: ${esc(d.date)}　 |　 گروه: ${esc(d.group)}</p><div class="preview-content">${fields.map(([h,v])=>`<h4>${h}</h4><p>${esc(v)}</p>`).join('')}</div><small>این پیش‌نویس بر اساس متن واردشده توسط دانشجو ساخته شده است؛ داده‌ها و نتیجه‌گیری‌ها باید با مشاهدات واقعی تطبیق داده شوند.</small>`;
 const preview=$('reportPreview');const printWin=window.open('','_blank');
 if(!printWin){alert('مرورگر بازشدن پنجره چاپ را مسدود کرده است. اجازه Pop-up را فعال کن و دوباره بزن.');return;}
 printWin.document.write(`<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><title>گزارش آزمایش</title><link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;600;700&display=swap" rel="stylesheet"><style>body{font-family:Vazirmatn,Tahoma,sans-serif;padding:35px;color:#142b43;line-height:2}h3{margin-top:35px}.preview-content h4{margin:22px 0 2px;color:#176ba8}.preview-content p{white-space:pre-wrap;margin:0 0 10px}.eyebrow{color:#1681c4;font-size:11px}.preview-watermark{color:#dbe8f3;font-weight:bold;font-size:22px;text-align:left}small{display:block;margin-top:45px;color:#687b8f;border-top:1px solid #ddd;padding-top:12px}</style></head><body>${preview.innerHTML}<script>window.onload=()=>window.print()<\/script></body></html>`);
 printWin.document.close();
});
