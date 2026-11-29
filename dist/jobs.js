(() => {
  const sources = [
    ['canonical', 'Canonical', 'greenhouse'],
    ['ritual', 'Ritual', 'greenhouse'],
    ['collabora', 'Collabora', 'lever'],
    ['clickhouse', 'ClickHouse', 'ashby'],
    ['livekit', 'LiveKit', 'ashby'],
    ['yotta', 'Yotta Labs', 'ashby'],
    ['pluralis-research', 'Pluralis Research', 'ashby'],
    ['quora', 'Quora', 'ashby'],
    ['mozilla', 'Mozilla', 'greenhouse']
  ].map(([id, name, provider]) => ({id, name, provider}));

  function endpoint({id, provider}) {
    if (provider === 'lever') return 'https://api.lever.co/v0/postings/'+id+'?mode=json';
    if (provider === 'ashby') return 'https://api.ashbyhq.com/posting-api/job-board/'+id;
    return 'https://boards-api.greenhouse.io/v1/boards/'+id+'/jobs?content=true';
  }
  const topics = {
    'C++': /\bc\+\+/i, 'Linux': /\blinux\b|\bubuntu\b/i, 'Git': /\bgit\b/i,
    'Многопоточность': /multi[- ]?thread|thread safety/i, 'OpenMP': /\bopenmp\b/i,
    'MPI': /\bmpi\b/i, 'Оптимизация памяти': /memory optimi|cache local|cache coher|memory bandwidth/i,
    'SIMD': /\bsimd\b|vectoriz|vectoris/i, 'Профилирование': /\bprofiling\b/i
  };
  const systems = /\bc\+\+|\bhpc\b|high.performance computing|parallel computing|distributed systems|low.latency|\bkernel\b|\bembedded\b|\bcompiler\b|\bopenmp\b|\bmpi\b|\bsimd\b|systems programming|storage engine|database internals|\blinux\b|\bubuntu\b|gpu programming|gpu kernels?|distributed training|distributed computing|cuda\b/i;
  const engineering = /engineer|developer|programmer|research|kernel|intern\b/i;
  const irrelevant = /\b(sales|manager|director|recruiter|marketing|product designer|legal|account executive|frontend|front.end|web engineer|growth engineer|usability engineer|developer relations|community engineer|alliances field|offensive security)\b/i;
  const starting = /\b(junior|graduate|intern|internship|associate|trainee|entry.level|early.career|new.grad|engineer i)\b/i;
  const advanced = /\b(senior|sr\.?|staff|principal|lead|architect)\b/i;
  const remote = /\bremote\b|home.based|work.from.home/i;
  const plain = text => String(text || '').replace(/&lt;/gi,'<').replace(/&gt;/gi,'>').replace(/<[^>]+>/g,' ').replace(/&(?:amp|nbsp);/gi,' ').replace(/\s+/g,' ').trim();

  function unpack(source, job) {
    if (source.provider === 'greenhouse') {
      return {id:job.internal_job_id || job.id, title:job.title, location:job.location?.name, description:plain(job.content),
        remote:remote.test(job.location?.name), url:job.absolute_url};
    }
    if (source.provider === 'lever') {
      return {id:job.id, title:job.text, location:job.categories?.location, url:job.hostedUrl,
        remote:job.workplaceType==='remote' || (!job.workplaceType && remote.test(job.categories?.location)),
        description:[job.descriptionPlain,...(job.lists || []).map(l=>plain(l.content))].join(' ')};
    }
    return {id:job.id, title:job.title, location:[job.location,...(job.secondaryLocations || []).map(l=>l.location)].filter(Boolean).join('; '),
      description:job.descriptionPlain, remote:job.isListed !== false && (job.workplaceType==='Remote' || (!job.workplaceType && job.isRemote)),
      url:job.jobUrl, internship:job.employmentType==='Intern'};
  }

  function parse(source, board) {
    const posts = source.provider === 'lever' ? board : board.jobs;
    if (!Array.isArray(posts)) throw Error('Unexpected job board format');
    const rows = [];
    for (const post of posts) {
      const job = unpack(source, post);
      if (!job.remote || !job.id || !job.title || !/^https:\/\//i.test(job.url)) continue;
      if (!engineering.test(job.title) || irrelevant.test(job.title)) continue;
      const description = job.description || '';
      const section = description.match(/(?:what we are looking for in you|what we are looking for|who you are)([\s\S]+?)(?=what we offer|benefits|about canonical|$)/i)?.[1];
      if (!systems.test(job.title+' '+(section || description))) continue;
      const level = advanced.test(job.title) ? 'advanced' : (starting.test(job.title) || job.internship ? 'entry' : 'other');
      rows.push({key:source.id+'-'+job.id, source:source.id, title:job.title.trim(), location:job.location || 'Remote',
        level, url:job.url, skills:Object.keys(topics).filter(t=>topics[t].test(section || description)), requirements:Boolean(section)});
    }
    return rows;
  }

  function groupJobs(rows) {
    const groups = new Map();
    for (const row of rows) {
      const key = row.source+':'+row.title.toLowerCase().replace(/\s+/g,' ').trim();
      if (!groups.has(key)) groups.set(key, {...row, group:key, keys:new Set(), postings:new Map()});
      const group = groups.get(key);
      group.keys.add(row.key);
      if (!group.postings.has(row.url)) group.postings.set(row.url, row.location);
    }
    const rank = {entry:0, other:1, advanced:2};
    return [...groups.values()].sort((a,b)=>rank[a.level]-rank[b.level] || a.title.localeCompare(b.title));
  }
  if (typeof window === 'undefined') { module.exports = {sources, endpoint, parse, groupJobs}; return; }
  const store = {
    get(key, fallback) { try {return JSON.parse(localStorage.getItem('hpc.jobs.'+key)) ?? fallback;} catch {return fallback;} },
    set(key, value) { try {localStorage.setItem('hpc.jobs.'+key, JSON.stringify(value));} catch {} }
  };
  const esc = v => String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const options = list => list.map(([v,t])=>'<option value="'+esc(v)+'">'+esc(t)+'</option>').join('');
  const sourceNames = Object.fromEntries(sources.map(s=>[s.id,s.name]));
  let generation = 0;
  window.renderJobs = async function(container, mastered = []) {
    const active = ++generation;
    const root = document.createElement('section');
    root.className = 'jobs-ui';
    container.replaceChildren(root);
    let feeds = store.get('boards-v2', {});
    const seen = new Set(store.get('seen', []));
    let mode = 'new', level = 'start', topic = '', company = '', details = '', limit = 24;
    let loading = false, failed = new Set(), current = [];
    const wasSeen = job => seen.has(job.group) || [...job.keys].some(k=>seen.has(k));
    const date = time => new Date(time).toLocaleString('ru-RU', {day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
    function card(job, index) {
      const name = sourceNames[job.source], postings = [...job.postings];
      const levelName = {entry:'Начало карьеры', other:'Смежная роль', advanced:'Опытный специалист'}[job.level];
      const openLink = ([url,region], label) => '<a href="'+esc(url)+'" data-open="'+index+'" target="_blank" rel="noopener noreferrer">'+esc(label || region)+' ↗</a>';
      const locations = [...new Set(job.postings.values())];
      return '<article class="job-card"><div class="job-company"><span class="job-emblem" aria-hidden="true">'+esc(name[0])+'</span>'+esc(name)+' · '+levelName+'</div><h3>'+esc(job.title)+'</h3><p class="job-muted">'+esc(locations.slice(0,2).join(' · '))+(locations.length>2?' · ещё '+(locations.length-2):'')+'</p><div class="job-tags">'+job.skills.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div><div class="job-actions"><button data-detail="'+index+'" aria-expanded="'+(details===job.group)+'">Сравнить навыки</button>'+openLink(postings[0],'Открыть вакансию')+'</div>'+
        (postings.length>1?'<details><summary>Объявления по регионам ('+postings.length+')</summary><ul>'+postings.map(p=>'<li>'+openLink(p)+'</li>').join('')+'</ul></details>':'')+
        (details===job.group?'<div class="job-compare"><b>Навыки из '+(job.requirements?'требований':'описания')+'</b>'+(!job.skills.length?'<p>Темы из учебного маршрута явно не указаны.</p>':job.skills.map(t=>'<div><span>'+esc(t)+'</span><strong>'+(mastered.includes(t)?'Освоено':'В плане')+'</strong></div>').join(''))+'<p>Проверьте опыт и доступные страны в объявлении работодателя.</p></div>':'')+'</article>';
    }
    function paint() {
      const groups = groupJobs(sources.flatMap(s=>feeds[s.id]?.rows || []));
      current = groups.filter(j=>wasSeen(j)===(mode==='seen') && (!company || company===j.source) && (!topic || j.skills.includes(topic)) &&
        (level==='all' || (level==='entry'?j.level==='entry':j.level!=='advanced')));
      root.innerHTML = '<div class="job-toolbar"><div class="job-tabs"><button data-tab="new" aria-pressed="'+(mode==='new')+'">Новые</button><button data-tab="seen" aria-pressed="'+(mode==='seen')+'">Просмотренные</button></div><button data-refresh '+(loading?'disabled':'')+'>Обновить ↻</button></div>'+
        '<div class="job-filters"><select data-level aria-label="Уровень вакансии">'+options([['start','Стартовые и смежные'],['entry','Только начало карьеры'],['all','Все уровни опыта']])+'</select><select data-company aria-label="Работодатель">'+options([['','Все работодатели'],...Object.entries(sourceNames)])+'</select><select data-topic aria-label="Тема вакансии">'+options([['','Все темы'],...Object.keys(topics).map(t=>[t,t])])+'</select></div>'+
        '<p class="job-meta" role="status">Найдено: '+current.length+' · '+(loading?'Обновляем источники…':failed.size?'Источников недоступно: '+failed.size:'Источники обновлены')+'</p><details class="job-meta"><summary>Источники ('+sources.length+')</summary><ul>'+sources.map(s=>'<li>'+esc(s.name)+' · '+(feeds[s.id]?'проверено '+esc(date(feeds[s.id].checked)):'нет данных')+(failed.has(s.id)?' · сейчас недоступен':'')+'</li>').join('')+'</ul></details>'+
        '<div class="job-cards">'+(current.length?current.slice(0,limit).map(card).join(''):'<div class="job-empty">'+(loading?'Загружаем объявления…':'По выбранным фильтрам вакансий нет.')+'</div>')+'</div>'+(current.length>limit?'<button class="spacer" data-more>Показать ещё</button>':'');
      root.querySelector('[data-level]').value=level;
      root.querySelector('[data-company]').value=company;
      root.querySelector('[data-topic]').value=topic;
    }
    async function refresh() {
      loading=true; failed.clear(); paint();
      await Promise.all(sources.map(async source=>{
        try {
          const response=await fetch(endpoint(source),{signal:AbortSignal.timeout(20000)});
          if (!response.ok) throw Error('Unavailable');
          const rows=parse(source,await response.json());
          feeds[source.id]={rows,checked:new Date().toISOString()};
        } catch { failed.add(source.id); }
      }));
      if(active!==generation)return;
      loading=false; store.set('boards-v2',feeds); paint();
    }
    function markSeen(el) {
      const job=current[Number(el.dataset.open)];
      if (!job) return;
      for (const k of [...store.get('seen',[]),job.group,...job.keys]) seen.add(k);
      store.set('seen',[...seen]); setTimeout(paint,0);
    }
    root.addEventListener('click',event=>{
      const el=event.target.closest('button,a');
      if(!el)return;
      if(el.hasAttribute('data-open')) return markSeen(el);
      if(el.hasAttribute('data-refresh')) return refresh();
      if(el.hasAttribute('data-more')) limit+=24;
      if(el.dataset.tab){mode=el.dataset.tab;limit=24;details='';}
      if(el.hasAttribute('data-detail')){const group=current[Number(el.dataset.detail)].group;details=details===group?'':group;}
      paint();
    });
    root.addEventListener('auxclick',e=>{const link=e.target.closest('a[data-open]');if(link && e.button===1)markSeen(link);});
    root.addEventListener('change',e=>{
      if(e.target.matches('[data-level]'))level=e.target.value;
      if(e.target.matches('[data-company]'))company=e.target.value;
      if(e.target.matches('[data-topic]'))topic=e.target.value;
      limit=24; paint();
    });
    loading=true;paint();
    try {
      const response=await fetch(new URL('jobs-snapshot.json',document.baseURI));
      if(response.ok){
        const snapshot=await response.json();
        for(const [id,feed] of Object.entries(snapshot.boards || {})){
          if(!feeds[id] || feed.checked>feeds[id].checked)feeds[id]=feed;
        }
      }
    } catch {}
    if(active===generation)await refresh();
  };
  const style = document.createElement("style");
  style.textContent = `
  .jobs-ui {color:#252f28;font-family:inherit}
  .jobs-ui button,.jobs-ui select {font:inherit;border:1px solid #d9ded5;color:#2d392e;background:white;border-radius:8px;cursor:pointer;padding:9px 13px}
  .job-toolbar,.job-filters,.job-actions,.job-tabs,.job-tags,.job-company {display:flex;align-items:center;gap:8px;flex-wrap:wrap}
  .job-toolbar {justify-content:space-between;margin-bottom:15px}.job-tabs {background:#e9ece4;padding:4px;gap:2px;border-radius:10px}
  .job-tabs button {border:0;background:transparent;color:#60705e}.job-tabs button[aria-pressed=true]{background:white;color:#253127;box-shadow:0 1px 3px #28302117}
  .job-filters select,.job-toolbar button,.job-actions {font-size:13px}.jobs-ui button:disabled{opacity:.6;cursor:wait}
  .job-meta,.job-muted,.job-compare p {color:#5d695e;font-size:13px;line-height:1.5}.jobs-ui a{color:#4b6344;text-underline-offset:3px}
  .job-cards {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(290px,100%),1fr));gap:14px;align-items:start}
  .job-card,.job-empty {padding:21px;border-radius:13px;background:white;border:1px solid #dce1d7}.job-card h3{font-size:19px;line-height:1.35;margin:14px 0 6px;color:#243026;font-weight:650}
  .job-company{color:#5e6c5e;font-weight:600;font-size:12px}.job-emblem{display:inline-grid;place-items:center;color:white;background:#d66739;border-radius:6px;width:24px;height:24px;font-weight:750}
  .job-muted{margin:0 0 14px}.job-tags>span{padding:4px 9px;font-size:12px;border-radius:6px;color:#425a37;background:#edf2e6}.job-actions{margin-top:18px;justify-content:space-between}
  .job-compare{border-top:1px solid #dae0d6;margin-top:15px;padding-top:15px;font-size:13px}.job-compare>div{display:flex;justify-content:space-between;padding:5px 0}.job-compare strong{color:#556c49}

  `;
  document.head.append(style);
})();





