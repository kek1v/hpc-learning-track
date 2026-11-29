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
    ['mozilla', 'Mozilla', 'greenhouse'],
    ['tenstorrent', 'Tenstorrent', 'greenhouse']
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

  function workplace(structured, location, description, isRemote) {
    const type = String(structured || '').toLowerCase();
    if (type === 'remote' || type === 'hybrid') return type;
    if (/^on[- ]?site$/.test(type)) return 'onsite';
    if (/hybrid/i.test(location)) return 'hybrid';
    const office = /on[- ]?site|office[- ]based|in[- ]office|in[- ]person/i;
    if (remote.test(location) && office.test(location)) return 'mixed';
    if (remote.test(location) || isRemote === true) return 'remote';
    if (office.test(location) || /(?:this (?:role|position|job) (?:is|requires)|workplace(?: type)?[ :]+)\s*(?:an? |fully )?(?:on[- ]?site|in[- ]office|in[- ]person)/i.test(description)) return 'onsite';
    if (/this (?:role|position) is (?:a )?hybrid/i.test(description)) return 'hybrid';
    return 'unknown';
  }
  function experience(title, internship) {
    if (advanced.test(title) || /\b(?:engineer|developer) (?:iv|v)\b/i.test(title)) return 'senior';
    if (starting.test(title) || internship) return 'junior';
    if (/\b(?:mid(?:dle)?(?:[- ]level)?|intermediate|(?:engineer|developer) (?:ii|2))\b/i.test(title)) return 'middle';
    return 'unknown';
  }

  function unpack(source, job) {
    if (source.provider === 'greenhouse') {
      return {id:job.internal_job_id || job.id, title:job.title, location:job.location?.name, description:plain(job.content),
        workplace:workplace('', job.location?.name || '', plain(job.content)), url:job.absolute_url};
    }
    if (source.provider === 'lever') {
      return {id:job.id, title:job.text, location:job.categories?.location, url:job.hostedUrl,
        workplace:workplace(job.workplaceType, job.categories?.location || '', job.descriptionPlain),
        description:[job.descriptionPlain,...(job.lists || []).map(l=>plain(l.content))].join(' ')};
    }
    return {id:job.id, title:job.title, location:[job.location,...(job.secondaryLocations || []).map(l=>l.location)].filter(Boolean).join('; '),
      description:job.descriptionPlain, hidden:job.isListed === false, workplace:workplace(job.workplaceType, job.location || '', job.descriptionPlain, job.isRemote),
      url:job.jobUrl, internship:job.employmentType==='Intern'};
  }

  function parse(source, board) {
    const posts = source.provider === 'lever' ? board : board.jobs;
    if (!Array.isArray(posts)) throw Error('Unexpected job board format');
    const rows = [];
    for (const post of posts) {
      const job = unpack(source, post);
      if (job.hidden || !job.id || !job.title || !/^https:\/\//i.test(job.url)) continue;
      if (!engineering.test(job.title) || irrelevant.test(job.title)) continue;
      const description = job.description || '';
      const section = description.match(/(?:what we are looking for in you|what we are looking for|who you are)([\s\S]+?)(?=what we offer|benefits|about canonical|$)/i)?.[1];
      if (!systems.test(job.title+' '+(section || description))) continue;
      const level = experience(job.title,job.internship);
      rows.push({key:source.id+'-'+job.id, source:source.id, title:job.title.trim(), location:job.location || '—', workplace:job.workplace,
        level, url:job.url, skills:Object.keys(topics).filter(t=>topics[t].test(section || description)), requirements:Boolean(section)});
    }
    return rows;
  }

  function groupJobs(rows) {
    const groups = new Map();
    for (const row of rows) {
      const key = row.source+':'+row.title.toLowerCase().replace(/\s+/g,' ').trim();
      if (!groups.has(key)) groups.set(key, {...row, group:key, keys:new Set(), formats:new Set(), postings:new Map()});
      const group = groups.get(key);
      group.keys.add(row.key);
      group.formats.add(row.workplace);
      if (!group.postings.has(row.url)) group.postings.set(row.url, row.location);
    }
    const rank = {junior:0, middle:1, unknown:2, senior:3};
    return [...groups.values()].sort((a,b)=>rank[a.level]-rank[b.level] || a.title.localeCompare(b.title));
  }
  if (typeof window === 'undefined') { module.exports = {sources, endpoint, parse, groupJobs}; return; }
  const store = {
    get(key, fallback) { try {return JSON.parse(localStorage.getItem('hpc.jobs.'+key)) ?? fallback;} catch {return fallback;} },
    set(key, value) { try {localStorage.setItem('hpc.jobs.'+key, JSON.stringify(value));} catch {} }
  };
  const esc = v => String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const options = list => list.map(([v,t])=>'<option value="'+esc(v)+'">'+esc(t)+'</option>').join('');
  const workLabels = {remote:L("Удалённо","Remote"), onsite:L("В офисе","On-site"), hybrid:L("Гибрид","Hybrid"), mixed:L("Удалённо или в офисе","Remote or on-site"), unknown:L("Формат не указан","Work arrangement unspecified")};
  const sourceNames = Object.fromEntries(sources.map(s=>[s.id,s.name]));
  let generation = 0;
  window.renderJobs = async function(container, mastered = []) {
    const active = ++generation;
    const root = document.createElement('section');
    root.className = 'jobs-ui';
    container.replaceChildren(root);
    let feeds = store.get('boards-v3', {});
    const seen = new Set(store.get('seen', []));
    let mode = 'new', level = 'all', format = 'all', sort = 'level', topic = '', company = '', details = '', limit = 24;
    let loading = false, failed = new Set(), current = [];
    const wasSeen = job => seen.has(job.group) || [...job.keys].some(k=>seen.has(k));
    const date = time => new Date(time).toLocaleString(document.documentElement.lang, {day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
    function card(job, index) {
      const name = sourceNames[job.source], postings = [...job.postings];
      const levelName = {junior:'Junior', middle:'Middle', senior:'Senior', unknown:L("Уровень не указан","Level unspecified")}[job.level];
      const formats = [...job.formats].map(f=>workLabels[f]).join(' / ');
      const openLink = ([url,region], label) => '<a href="'+esc(url)+'" data-open="'+index+'" target="_blank" rel="noopener noreferrer">'+esc(label || region)+' ↗</a>';
      const locations = [...new Set(job.postings.values())];
      return '<article class="job-card"><div class="job-company"><span class="job-emblem" aria-hidden="true">'+esc(name[0])+'</span>'+esc(name)+' · '+levelName+' · '+formats+'</div><h3>'+esc(job.title)+'</h3><p class="job-muted">'+esc(locations.slice(0,2).join(' · '))+(locations.length>2?(' · '+L("ещё","more")+' ')+(locations.length-2):'')+'</p><div class="job-tags">'+job.skills.map(t=>'<span>'+esc(topicLabel(t))+'</span>').join('')+'</div><div class="job-actions"><button data-detail="'+index+'" aria-expanded="'+(details===job.group)+('">'+L("Сравнить навыки","Compare skills")+'</button>')+openLink(postings[0],L("Открыть вакансию","View job"))+'</div>'+
        (postings.length>1?('<details><summary>'+L("Объявления по регионам","Regional postings")+' (')+postings.length+')</summary><ul>'+postings.map(p=>'<li>'+openLink(p)+'</li>').join('')+'</ul></details>':'')+
        (details===job.group?('<div class="job-compare"><b>'+L("Навыки из","Skills from the")+' ')+(job.requirements?L("требований","requirements"):L("описания","description"))+'</b>'+(!job.skills.length?('<p>'+L("Темы из учебного маршрута явно не указаны.","The posting does not explicitly mention any course topics.")+'</p>'):job.skills.map(t=>'<div><span>'+esc(topicLabel(t))+'</span><strong>'+(mastered.includes(t)?L("Освоено","Mastered"):L("В плане","To learn"))+'</strong></div>').join(''))+('<p>'+L("Проверьте опыт и доступные страны в объявлении работодателя.","Check the employer's posting for experience requirements and eligible countries.")+'</p></div>'):'')+'</article>';
    }
    function paint() {
      const rows = sources.flatMap(s=>feeds[s.id]?.rows || []);
      const groups = groupJobs(rows.filter(j=>(level==='all' || level===j.level) && (format==='all' || format===j.workplace || (j.workplace==='mixed' && ['remote','onsite'].includes(format)))));
      current = groups.filter(j=>wasSeen(j)===(mode==='seen') && (!company || company===j.source) && (!topic || j.skills.includes(topic)));
      if (sort !== 'level') current.sort((a,b)=>Number(b.formats.has(sort) || b.formats.has('mixed')) - Number(a.formats.has(sort) || a.formats.has('mixed')));
      root.innerHTML = '<div class="job-toolbar"><div class="job-tabs"><button data-tab="new" aria-pressed="'+(mode==='new')+('">'+L("Новые","New")+'</button><button data-tab="seen" aria-pressed="')+(mode==='seen')+('">'+L("Просмотренные","Viewed")+'</button></div><button data-refresh ')+(loading?'disabled':'')+('>'+L("Обновить","Refresh")+' ↻</button></div>')+
        ('<div class="job-filters"><select data-level aria-label="'+L("Уровень вакансии","Experience level")+'">')+options([['all',L("Все уровни опыта","All experience levels")],['junior','Junior'],['middle','Middle'],['senior','Senior'],['unknown',L("Уровень не указан","Level unspecified")]])+('</select><select data-format aria-label="'+L("Формат работы","Work arrangement")+'">')+options([['all',L("Все форматы","All work arrangements")],['remote',workLabels.remote],['onsite',workLabels.onsite],['hybrid',workLabels.hybrid],['unknown',workLabels.unknown]])+('</select><select data-sort aria-label="'+L("Сортировка","Sort order")+'">'+options([['level',L('По уровню опыта','By experience level')],['remote',L('Сначала удалённые','Remote first')],['onsite',L('Сначала офисные','On-site first')]])+'</select><select data-company aria-label="'+L("Работодатель","Employer")+'">')+options([['',L("Все работодатели","All employers")],...Object.entries(sourceNames)])+('</select><select data-topic aria-label="'+L("Тема вакансии","Job topic")+'">')+options([['',L("Все темы","All topics")],...Object.keys(topics).map(t=>[t,topicLabel(t)])])+'</select></div>'+
        ('<p class="job-meta" role="status">'+L("Найдено","Matches")+': ')+current.length+' · '+(loading?L("Обновляем источники…","Refreshing sources…"):failed.size?(L("Источников недоступно","Unavailable sources")+': ')+failed.size:L("Источники обновлены","Sources refreshed"))+('</p><details class="job-meta"><summary>'+L("Источники","Sources")+' (')+sources.length+')</summary><ul>'+sources.map(s=>'<li>'+esc(s.name)+' · '+(feeds[s.id]?(L("проверено","checked")+' ')+esc(date(feeds[s.id].checked)):L("нет данных","no data"))+(failed.has(s.id)?(' · '+L("сейчас недоступен","currently unavailable")):'')+'</li>').join('')+'</ul></details>'+
        '<div class="job-cards">'+(current.length?current.slice(0,limit).map(card).join(''):'<div class="job-empty">'+(loading?L("Загружаем объявления…","Loading jobs…"):L("По выбранным фильтрам вакансий нет.","No jobs match these filters."))+'</div>')+'</div>'+(current.length>limit?('<button class="spacer" data-more>'+L("Показать ещё","Show more")+'</button>'):'');
      root.querySelector('[data-level]').value=level;
      root.querySelector('[data-format]').value=format;
      root.querySelector('[data-sort]').value=sort;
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
      loading=false; store.set('boards-v3',feeds); paint();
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
      if(e.target.matches('[data-sort]'))sort=e.target.value;
      if(e.target.matches('[data-format]'))format=e.target.value;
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







