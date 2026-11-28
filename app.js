'use strict';
(() => {
  const data = window.GROUP;
  const $ = id => document.getElementById(id);
  const el = (tag, cls, text) => { const n = document.createElement(tag); if(cls) n.className=cls; if(text) n.textContent=text; return n; };
  const link = (title,url,cls) => {const a=el('a',cls,title); if (/^(https?:\/\/|mailto:)/.test(url)) a.href=url; return a;};
  const time = value => {const [h,m]=value.split(':').map(Number);return `${h%12||12}:${String(m).padStart(2,'0')} ${h<12?'AM':'PM'}`;};
  const range = m => !m.end ? `${time(m.start)} – [TBD]` : time(m.start).endsWith(time(m.end).slice(-2)) ? `${time(m.start).slice(0,-3)}–${time(m.end)}` : `${time(m.start)}–${time(m.end)}`;
  const now = new Date();
  const easternTime = new Intl.DateTimeFormat('en-GB',{timeZone:'America/New_York',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(now);
  const today = new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
  function render(id) {
    const semester = data.semesters.find(s=>s.id===id) || data.semesters.find(s=>s.id===data.currentSemester) || data.semesters[0];
    $('semester-label').textContent=semester.label + (semester.id!==data.currentSemester?' · Archive':'');
    $('theme').textContent=semester.theme;
    document.querySelectorAll('.semester-caption').forEach(n=>n.textContent=semester.label);
    $('schedule-note').textContent=semester.scheduleNote || '';
    $('meetings').replaceChildren();
    const meetings=[...semester.meetings].sort((a,b)=>a.date.localeCompare(b.date));
    const next=semester.id===data.currentSemester ? meetings.find(m=>!m.isBreak && (m.date>today || (m.date===today && (!m.end || easternTime<m.end)))) : null;
    for(const m of meetings){
      const card=el('details','meeting'+(m===next?' meeting-upcoming':''));
      card.open=m===next;
      const summary=el('summary','meeting-summary');
      const content=el('div','meeting-content');
      const statuses=[];if(m.first)statuses.push('First meeting');if(m.week!=null)statuses.push('Week '+m.week);if(m===next)statuses.push(m.date===today?'Today':'Upcoming');
      if(statuses.length)summary.append(el('p','meeting-status',statuses.join(' · ')));
      const date=el('time','meeting-date',new Intl.DateTimeFormat('en-US',{weekday:'long',year:'numeric',month:'long',day:'numeric',timeZone:'UTC'}).format(new Date(m.date+'T12:00:00Z')));date.dateTime=m.date;
      summary.append(date);
      if(!m.isBreak)summary.append(el('p','meeting-time',range(m)+' ET'));
      summary.append(el('h3','',m.topic));
      card.append(summary,content);
      if(m.leader) content.append(el('p','meeting-meta','Discussion leader: '+m.leader));
      if(m.presenter) content.append(el('p','meeting-meta','Presenter: '+m.presenter));
      if(m.location)content.append(el('p','meeting-meta',m.location));
      if(m.meetingUrl){const p=el('p','meeting-meta');p.append(link('Join the meeting',m.meetingUrl));content.append(p);}
      if(m.description)content.append(el('p','meeting-description',m.description));
      const ul=el('ul');for(const r of m.readings){const li=el('li');if(r.author)li.append(document.createTextNode(r.author+', '));li.append(link(r.title,r.url));ul.append(li);}if(m.readings.length)content.append(ul);
      const handouts=m.handouts || (m.handout ? [{file:m.handout,title:m.handoutLabel || 'Download handout (PDF)'}] : []);
      for(const h of handouts){
        if(!/^[a-zA-Z0-9][a-zA-Z0-9._-]*\.pdf$/.test(h.file))continue;
        const p=el('p','meeting-meta');
        const a=el('a','',h.title);a.href=h.file;a.download=h.file;
        p.append(a);content.append(p);
      }
      if(m.notes)content.append(el('p','meeting-notes',m.notes));$('meetings').append(card);
    }
    if(!meetings.length)$('meetings').append(el('p','muted','Meeting dates will be announced here.'));
    $('reading-groups').replaceChildren();
    for(const g of semester.readingGroups){const row=el('div','reading-group');row.append(el('h3','',g.topic));const ul=el('ul','paper-list');for(const p of g.papers){const li=el('li');li.append(link(p.title,p.url,'paper-title'));for(const r of p.related||[]){const related=el('span','related');related.append(link(r.title,r.url));li.append(related);}ul.append(li);}row.append(ul);$('reading-groups').append(row);}
    $('semester-select').value=semester.id;
  }
  for(const s of data.semesters){const o=el('option','',s.label+(s.id!==data.currentSemester?' (archive)':''));o.value=s.id;$('semester-select').append(o);}
  $('semester-picker').hidden=data.semesters.length<2;
  $('semester-select').addEventListener('change',e=>{render(e.target.value);const u=new URL(location.href);u.searchParams.set('semester',e.target.value);history.replaceState(null,'',u);});
  render(new URLSearchParams(location.search).get('semester')||data.currentSemester);
  if(data.organizers.length){$('organizers').replaceChildren();for(const o of data.organizers){const div=el('div','organizer');const name=el('strong');name.append(o.profile?link(o.name,o.profile):document.createTextNode(o.name));div.append(name);if(o.affiliation)div.append(el('p','muted',o.affiliation));$('organizers').append(div);}}
})();
