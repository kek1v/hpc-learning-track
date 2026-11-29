const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths={home:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',route:'M4 5a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M16 19a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M8 5h7a4 4 0 0 1 0 8H9a3 3 0 0 0 0 6h7',journal:'M4 3h15v18H4z M8 3v18 M11 8h5 M11 12h4',repeat:'M20 8a8 8 0 0 0-14-2L3 9 M3 4v5h5 M4 16a8 8 0 0 0 14 2l3-3 M21 20v-5h-5',skills:'M3 18v-4h4v4z M10 18V9h4v9z M17 18V4h4v14z',jobs:'M3 7h18v14H3z M8 7V4h8v3 M3 12q9 5 18 0 M11 13h2',clock:'M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0 M12 6v6l4 2',fire:'M12 2c0 6-5 7-4 12-2-1-2-3-2-4-5 8 2 13 7 11 8-2 7-9 3-13 1 3-1 4-2 4 1-4 0-7-2-10z',arrow:'M4 12h15 M14 7l5 5-5 5',book:'M3 5q5-2 9 1 5-3 9-1v14q-5-2-9 1-4-3-9-1z M12 6v14',cal:'M3 5h18v16H3z M7 3v4 M17 3v4 M3 10h18',activity:'M2 13h5l3-8 4 14 3-7h5'};
const ic=k=>'<svg aria-hidden="true" class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>';
const navs={home:L("Обзор","Overview"),route:L("Учебный маршрут","Learning path"),journal:L("Журнал ошибок","Error journal"),repeat:L("Повторение","Review"),skills:L("Мои навыки","My skills"),jobs:L("Вакансии","Jobs")};
const key='hpc-track-v1',today=()=>dateKey(new Date()),dateKey=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'),later=n=>{let d=new Date();d.setDate(d.getDate()+n);return dateKey(d)};
let state=Object.assign({checks:{},notes:{},done:[],skills:[],logs:[],reviews:{},activity:{}},JSON.parse(localStorage.getItem(key)||'{}'));
const save=()=>localStorage.setItem(key,JSON.stringify(state)),touch=()=>{state.activity[today()]=(state.activity[today()]||0)+1;save()};
const C=window.course, lessons=C.flatMap((m,i)=>m.lessons.map((l,j)=>({...l,i,j,id:i+'-'+j}))),lesson=id=>lessons.find(l=>l.id===id),next=()=>lessons.find(l=>!state.done.includes(l.id)),due=()=>Object.keys(state.reviews).filter(k=>state.reviews[k].date<=today()),dialog=$('#dialog'),closeDialog=()=>dialog.close();
let routeFilter=L("Все темы","All topics"),page='home';
function nav(ids){return ids.map(k=>'<a href="#'+k+'" class="'+(k===page?'active':'')+'">'+ic(k)+navs[k]+'</a>').join('')}
function title(t,p){return '<h1>'+t+'</h1><p class="intro">'+p+'</p>'}
function terrain(){
const P=(x,y)=>{let z=64*Math.exp(-(((x-.17)/.54)**2+((y+.15)/.56)**2))+38*Math.exp(-(((x+.6)/.48)**2+((y-.4)/.5)**2));return [(220+x*112+y*76).toFixed(2),(142+y*43-x*19-z*1.42).toFixed(2)]};
let g='';for(let axis=0;axis<2;axis++)for(let n=-18;n<=18;n++){let pts=[];for(let m=-36;m<=36;m++)pts.push((axis?P(n/18,m/36):P(m/36,n/18)).join(','));g+='<polyline points="'+pts.join(' ')+'"/>'}
const peak=P(.17,-.15);return ('<svg class="terrain" viewBox="0 0 455 212" preserveAspectRatio="xMidYMid slice" aria-label="'+L("Координатная сетка с поверхностью функции","Surface plot on a coordinate grid")+'"><defs><pattern id="dots" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".7" fill="#879b72" opacity=".5"/></pattern></defs><rect width="455" height="212" fill="url(#dots)"/><g fill="none" stroke="#6a835a" stroke-width=".7">')+g+'</g><g stroke="#ed824a" stroke-width="1.4"><path d="M'+peak[0]+' '+peak[1]+'v-25h25" fill="none"/><circle cx="'+peak[0]+'" cy="'+peak[1]+'" r="3.8" fill="#ef8048"/></g><g fill="#68805b" font-size="9" font-family="monospace"><text x="263" y="32">z = f(x,y)</text><text x="404" y="181">x</text><text x="46" y="184">y</text></g><g stroke="#899b79" fill="none" stroke-width="1"><path d="M18 23v-7h7 M429 16h7v7 M18 185v7h7 M429 192h7v-7"/></g></svg>'}

function streak(){let n=0,d=new Date();if(!state.activity[dateKey(d)])d.setDate(d.getDate()-1);while(state.activity[dateKey(d)]){n++;d.setDate(d.getDate()-1)}return n}
function home(){
  const current=next();
  const percent=Math.round(100*state.done.length/lessons.length);
  const hero=current
    ? '<div class="eyebrow">'+L("ТЕКУЩИЙ МОДУЛЬ","CURRENT MODULE")+' · '+String(current.i+1).padStart(2,'0')+' / '+String(C.length).padStart(2,'0')+'</div><h2>'+esc(C[current.i].name)+'</h2><p>'+esc(current.title)+' · '+L('Урок','Lesson')+' '+(current.j+1)+' / '+C[current.i].lessons.length+'</p><button class="primary" onclick="openLesson(\''+current.id+'\')">'+(state.done.length?L('Продолжить обучение','Continue learning'):L('Начать обучение','Start learning'))+'</button>'
    : '<h2>'+L('Маршрут пройден','Learning path complete')+'</h2><p>'+L('Вернитесь к карточкам, чтобы закрепить изученное.','Revisit your review cards to reinforce what you learned.')+'</p><a class="primary" href="#repeat">'+navs.repeat+'</a>';
  const stat=(icon,label,value,footer)=>'<div class="stat"><div class="label">'+ic(icon)+' '+label+'</div><div class="metric">'+value+'</div>'+footer+'</div>';
  const cards=C.map((m,i)=>'<button class="panel" style="text-align:left" onclick="toModule('+i+')"><div class="row"><span class="num">'+String(i+1).padStart(2,'0')+'</span>'+ic('arrow')+'</div><h3 style="margin-top:12px">'+esc(m.name)+'</h3><p>'+L('Уроков пройдено','Lessons completed')+': '+state.done.filter(id=>id.startsWith(i+'-')).length+' / '+m.lessons.length+'</p></button>').join('');
  return title(L('Учебный центр','Learning hub'),L('Ваш маршрут в высокопроизводительные вычисления.','Your path into high-performance computing.'))+'<section class="hero">'+terrain()+hero+'</section><div class="stats">'+
    stat('route',L('Прогресс маршрута','Course progress'),percent+'%', '<div class="bar"><i style="width:'+percent+'%"></i></div>')+
    stat('book',L('Пройдено уроков','Lessons completed'),state.done.length+' <small>/ '+lessons.length+'</small>','')+
    stat('fire',L('Серия занятий','Study streak'),streak()+' <small>'+L('дн.','days')+'</small>','')+
    '</div><div class="row"><h2 class="sectiontitle">'+navs.route+'</h2><a class="dailybtn" href="#route">'+L('Все модули','All modules')+'</a></div><div class="practicegrid">'+cards+'</div>';
}
function filters(){return '<div class="filters">'+[L("Все темы","All topics"),...C.map(m=>m.name)].map((n,i)=>'<button class="filter '+(routeFilter===n?'sel':'')+'" onclick="filterTopic('+i+')">'+esc(n)+'</button>').join('')+'</div>'}
function filterTopic(i){routeFilter=i?C[i-1].name:L("Все темы","All topics");render()}
function toModule(i){routeFilter=C[i].name;location.hash='route'}
function noteField(id) {
  return ('<label class="form">'+L("Мой ответ и результаты практики","My answer and practice results")+'<textarea class="study-note" oninput="saveNote(\'')+id+('\',this.value)" placeholder="'+L("Запишите прогноз, результат запуска или причину расхождения.","Record your prediction, the result, or why they differed.")+'">')+esc(state.notes[id]||'')+'</textarea></label>';
}
function saveNote(id,text){state.notes[id]=text;save()}
function routeView(skills=false) {
  const activeModule=next()?.i ?? C.length-1;
  const sections=C.map((module,i)=>{
    if(routeFilter!==L("Все темы","All topics") && routeFilter!==module.name)return '';
    const selected=skills?state.skills:state.done;
    const items=skills?module.skills:module.lessons;
    const count=items.filter((_,j)=>selected.includes(i+'-'+j)).length;
    const rows=items.map((item,j)=>{
      const id=i+'-'+j;
      if(skills){
        const group=module.skillGroups.find(group=>group.start===j);
        const heading=group?'<h3 class="skill-category">'+esc(group.title)+'</h3>':'';
        return heading+'<div class="skill-line"><label class="skillcheck"><input type="checkbox" '+(selected.includes(id)?'checked':'')+' onchange="toggleSkill(\''+id+'\',this)">'+esc(item)+'</label><button class="skill-lesson" onclick="openLesson(\''+id+'\')" aria-label="'+esc(module.lessons[j].title)+'">'+L('К уроку','View lesson')+'</button></div>';
      }
      return '<button class="lessonrow" onclick="openLesson(\''+id+'\')"><span><small class="tiny">'+String(j+1).padStart(2,'0')+'</small>　'+esc(item.title)+'</span><span class="arrow">'+(selected.includes(id)?'✓':'→')+'</span></button>';
    }).join('');
    const score=state.checks[i]?.score;
    const test=skills?'':'<button class="secondary spacer" onclick="openCheck('+i+(')">'+L("Проверка модуля","Module quiz")+' · ')+(score===undefined?L("3 вопроса","3 questions"):score+' / 3')+'</button>';
    return '<section class="panel"><details class="module-accordion" '+(routeFilter!==L("Все темы","All topics")||activeModule===i?'open':'')+'><summary><span class="num">'+String(i+1).padStart(2,'0')+'</span><h2>'+esc(module.name)+'</h2><span class="tag module-count">'+count+' / '+items.length+'</span></summary>'+rows+test+'</details></section>';
  }).join('');
  return title(navs[page],skills?L("Отмечайте навыки, которые можете применить самостоятельно.","Check the skills you can apply independently."):lessons.length+(' '+L("уроков в девяти модулях. После практики проверьте себя без подсказок.","lessons across nine modules. After practice, test yourself without hints.")))+filters()+'<div class="stack">'+sections+'</div>';
}
function toggleSkill(id,input){
  state.skills=state.skills.filter(x=>x!==id);
  if(input.checked)state.skills.push(id);
  save();
  const section=input.closest('details');
  section.querySelector('.module-count').textContent=section.querySelectorAll('input:checked').length+' / '+section.querySelectorAll('input').length;
}
function modal(html){dialog.innerHTML=html;if(!dialog.open)dialog.showModal()}
const dialogTop=t=>'<div class="row"><span class="eyebrow">'+esc(t)+('</span><button class="close" aria-label="'+L("Закрыть","Close")+'" onclick="closeDialog()">×</button></div>');
function firstRun(id){
  if(id!=='0-0')return '';
  return '<details><summary>'+L('Перед первым запуском','Before your first run')+'</summary><p>'+L('Примеры рассчитаны на терминал Linux с компилятором C++17. В Windows подойдёт терминал Linux в WSL. Проверьте компилятор командой g++ --version, создайте каталог для упражнений и сохраните пример первого урока в файле main.cpp в этом каталоге.','The examples use a Linux terminal and a C++17 compiler. On Windows, a Linux terminal in WSL works too. Run g++ --version, create a practice directory and save the first example there as main.cpp.')+'</p><pre>mkdir -p hpc-practice\ncd hpc-practice\ng++ --version</pre></details>';
}
function openLesson(id){let l=lesson(id);modal(dialogTop(C[l.i].name+(' / '+L("Урок","Lesson")+' ')+(l.j+1))+'<h2>'+esc(l.title)+'</h2>'+firstRun(id)+'<p>'+esc(l.explanation)+'</p><pre><code>'+esc(l.code)+('</code></pre><h3>'+L("Практика","Practice")+'</h3><p>')+esc(l.task)+('</p><h3>'+L("Самопроверка","Self-check")+'</h3><p>')+esc(l.check)+'</p>'+noteField(id)+('<details><summary>'+L("Сверить ответ","Check your answer")+'</summary><p>')+esc(l.answer)+'</p></details><div class="row spacer"><button class="secondary" onclick="errorForm('+l.i+',\''+id+('\')">'+L("Записать ошибку","Log an error")+'</button><button class="primary" onclick="finishLesson(\'')+id+'\')">'+(state.done.includes(id)?(L("Урок пройден","Lesson completed")+' ✓'):L("Завершить урок","Complete lesson"))+'</button></div>')}
function finishLesson(id){
  if(!state.done.includes(id)){
    state.done.push(id);
    state.reviews[id] ??= {step:0,date:later(1)};
    touch();
  }
  closeDialog();
  render();
}
function journal(){return title(navs.journal,L("Фиксируйте причину ошибки и рабочее решение, чтобы вернуться к слабым темам.","Record what caused an error and how you solved it so you can revisit difficult topics."))+('<button class="primary spacer" onclick="errorForm(0)">+ '+L("Записать ошибку","Log an error")+'</button>')+filters()+('<section class="panel"><h2>'+L("Записи","Entries")+'</h2>')+(state.logs.filter(x=>routeFilter===L("Все темы","All topics")||C[x.i].name===routeFilter).reverse().map(x=>'<article class="weak"><span class="tag">'+esc(x.id && lesson(x.id) ? C[x.i].name+" · "+lesson(x.id).title : C[x.i].name)+'</span> <small class="tiny">'+esc(x.date)+'</small><h3>'+esc(x.error)+'</h3><p>'+esc(x.fix)+'</p></article>').join('')||('<p class="empty">'+L("Пока нет записей. Добавьте ошибку из практики и укажите, что помогло её исправить.","No entries yet. Record a mistake from practice and what helped you fix it.")+'</p>'))+'</section>'}
function errorForm(moduleIndex,sourceId=null){
  const selected=sourceId || lessons.find(l=>l.i===moduleIndex && !state.done.includes(l.id))?.id || moduleIndex+'-0';
  const groups=C.map((m,i)=>'<optgroup label="'+esc(m.name)+'">'+m.lessons.map((l,j)=>{
    const id=i+'-'+j;
    return '<option value="'+id+'" '+(id===selected?'selected':'')+'>'+esc(l.title)+'</option>';
  }).join('')+'</optgroup>').join('');
  modal(dialogTop(navs.journal)+'<h2>'+L('Новая запись','New entry')+'</h2><form id="errform"><label class="form">'+L('Урок для повторения','Lesson to review')+'<select name="lesson">'+groups+'</select></label><label class="form">'+L('Где возникла ошибка?','What went wrong?')+'<textarea required name="error" maxlength="2000"></textarea></label><label class="form">'+L('Решение или следующий шаг','Solution or next step')+'<textarea required name="fix" maxlength="2000"></textarea></label><button class="primary">'+L('Сохранить запись','Save entry')+'</button></form>');
  $('#errform').onsubmit=event=>{
    event.preventDefault();
    const form=new FormData(event.target), chosen=lesson(form.get('lesson'));
    state.logs.push({i:chosen.i,id:chosen.id,error:form.get('error'),fix:form.get('fix'),date:today()});
    state.reviews[chosen.id]={step:0,date:today()};
    save();
    closeDialog();
    render();
  };
}
function schedule(id,ok){let r=state.reviews[id];r.step=ok?Math.min(4,r.step+1):0;r.date=later([1,3,7,14,30][r.step]);touch()}
function reviewCard(id){let l=lesson(id);modal(dialogTop((L("Повторение","Review")+' · ')+C[l.i].name)+'<h2>'+esc(l.title)+'</h2><p>'+esc(l.check)+('</p><details><summary>'+L("Показать ответ","Show answer")+'</summary><p>')+esc(l.answer)+'</p></details><div class="row spacer"><button class="secondary" onclick="reviewResult(\''+id+('\',false)">'+L("Повторить завтра","Review tomorrow")+'</button><button class="primary" onclick="reviewResult(\'')+id+('\',true)">'+L("Вспомнил","I remembered")+'</button></div>'))}
function reviewResult(id,ok){schedule(id,ok);closeDialog();render()}
function repeatView(){let entries=Object.entries(state.reviews).sort((a,b)=>a[1].date.localeCompare(b[1].date));return title(L("Повторение","Review"),L("Первое повторение — через день после урока. Успешные ответы увеличивают интервал до 3, 7, 14 и 30 дней.","Your first review is one day after the lesson. Successful recalls extend the interval to 3, 7, 14 and 30 days."))+('<section class="panel spacer"><div class="paneltop"><h2>'+L("Карточки для повторения","Review cards")+'</h2><span class="tag">'+L("На сегодня","Due today")+': ')+due().length+'</span></div>'+(entries.map(([id,r])=>'<button class="lessonrow" onclick="reviewCard(\''+id+'\')"><span>'+esc(lesson(id).title)+'</span><span class="tag">'+(r.date<=today()?L("Сегодня","Today"):r.date)+'</span></button>').join('')||('<p class="empty">'+L("Завершите первый урок или добавьте запись в журнал ошибок. Здесь появится вопрос для самопроверки.","Complete a lesson or log an error to add a review question here.")+'</p>'))+'</section>'}
function render(){let old=page;page=location.hash.slice(1)||'home';if(!Object.hasOwn(navs,page))page='home';if(old!==page){window.scrollTo(0,0);if(page!=='route')routeFilter=L("Все темы","All topics")}document.body.classList.remove('navopen');$('#learn').innerHTML=nav(['home','route','journal','repeat','skills']);$('#career').innerHTML=nav(['jobs']);$('#crumb').textContent=navs[page];$('#page').innerHTML=page==='home'?home():page==='route'?routeView():page==='skills'?routeView(true):page==='journal'?journal():page==='repeat'?repeatView()
:title(L("Вакансии","Jobs"),L("Выберите уровень и формат работы, затем сравните требования со своими навыками.","Choose an experience level and work arrangement, then compare the requirements with your skills."))+'<div id="joblist" class="spacer"></div>';if(page==='jobs')window.renderJobs($('#joblist'),C.filter((m,i)=>m.skills.slice(0,3).every((_,j)=>state.skills.includes(i+'-'+j))).map(m=>m.topicKey || m.name))}
window.addEventListener('hashchange',render);$('.menu').onclick=()=>document.body.classList.toggle('navopen');dialog.addEventListener('click',e=>{if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog()}});render();

