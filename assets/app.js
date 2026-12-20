(function(){

 'use strict';
 const $=(q,root=document)=>root.querySelector(q), $$=(q,root=document)=>Array.from(root.querySelectorAll(q));
 const el=id=>document.getElementById(id);
 const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const glyph={
  home:'M3 10 12 2.8 21 10V20A1 1 0 0 1 20 21H15V14H9V21H4A1 1 0 0 1 3 20Z',
  search:'M16.9 16.9 21 21 M18 10.5A7.5 7.5 0 1 1 3 10.5A7.5 7.5 0 0 1 18 10.5',
  bookmark:'M6 3H18A1 1 0 0 1 19 4V21L12 16 5 21V4A1 1 0 0 1 6 3Z',
  book:'M12 6C9 4 5 4 2 4V19Q8 18 12 20Q16 18 22 19V4Q16 3 12 6V20',
  open:'M2 6H9L11.5 8.5H21.5V20H2ZM4 6V4H10L12 6H20V8',
  compass:'M22 12A10 10 0 1 1 2 12A10 10 0 0 1 22 12M16.5 7.5L13.5 13.5 7.5 16.5 10.5 10.5Z',
  spark:'M9.8 3Q10.7 11 18 12Q11 12.9 9.8 21Q8.8 13 2 12Q8.8 10.9 9.8 3ZM19 2V8M16 5H22M19 17V21M17 19H21',
  lib:'M4 3H15V8M4 3V18A2 2 0 0 0 6 20H8M4 16Q4 14 8 14M8 7H11M12 10H20A1 1 0 0 1 21 11V17A1 1 0 0 1 20 18H16L12 21V18A1 1 0 0 1 11 17V11A1 1 0 0 1 12 10ZM14.5 14H17.5',
  layers:'M2 7L12 2.5 22 7 12 11.5ZM2 12L12 16.5 22 12M2 17L12 21.5 22 17',
  grid:'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z',
  clock:'M22 12A10 10 0 1 1 2 12A10 10 0 0 1 22 12M12 6V12L16 14.5',
  tick:'M4 12 9.2 17 20 6.5',
  down:'M6.5 9 12 14.5 17.5 9',right:'M9 6 15 12 9 18',left:'M15 6 9 12 15 18',close:'M5 5 19 19M5 19 19 5',
  arrow:'M3 12H21M14 5 21 12 14 19',back:'M21 12H3M10 5 3 12 10 19',go:'M5 19 19 5H7M19 5V17',
  menu:'M2.5 5H21.5M2.5 12H21.5M2.5 19H15',list:'M4 5H4.8M4 12H4.8M4 19H4.8M9 5H21M9 12H21M9 19H21',
  screen:'M4 4H20V16H4ZM2 4H22M12 16V21M8 21H16M8 12L11 9 13 11 16 8',
  report:'M4 3H20A1 1 0 0 1 21 4V20A1 1 0 0 1 20 21H4A1 1 0 0 1 3 20V4A1 1 0 0 1 4 3ZM8 16V12M12 16V7M16 16V10',
  chat:'M6 4H18Q21 4 21 7V15Q21 18 18 18H10L5 21V18Q3 18 3 15V7Q3 4 6 4ZM7.5 9H16.5M7.5 13H13',
  photo:'M5 3H19Q21 3 21 5V19Q21 21 19 21H5Q3 21 3 19V5Q3 3 5 3ZM3 16 8 11 12 15 15 12 21 18M16 8A1 1 0 1 1 14 8A1 1 0 0 1 16 8',
  fix:'M5 6H19Q21 6 21 8V18Q21 20 19 20H5Q3 20 3 18V8Q3 6 5 6ZM8 6V3H16V6M12 10V16M9 13H15',
  copy:'M8 10Q8 8 10 8H19Q21 8 21 10V19Q21 21 19 21H10Q8 21 8 19ZM15 5Q15 3 13 3H5Q3 3 3 5V13Q3 15 5 15',
  expand:'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15',
  plus:'M5 12H19M12 5V19',minus:'M5 12H19',reset:'M3 11A9 9 0 1 1 6 19M3 4V11H10',
  route:'M7 7.5A2.5 2.5 0 1 1 7 2.5A2.5 2.5 0 0 1 7 7.5ZM9.5 5H17.5A3.5 3.5 0 0 1 17.5 12H6.5A3.5 3.5 0 0 0 6.5 19H14.5M17 21.5A2.5 2.5 0 1 1 17 16.5A2.5 2.5 0 0 1 17 21.5Z',
  save:'M12 2V15M6.5 10 12 15.5 17.5 10M3 16V19Q3 21 5 21H19Q21 21 21 19V16',
  tip:'M8 16C8 12 5 12 5 8.7A7 7 0 0 1 19 8.7C19 12 16 12 16 16ZM9 20H15M11 22H13',
  lock:'M7 10V7Q7 2 12 2Q17 2 17 7V10M5 10H19V21H5ZM12 14V17',
  edit:'M3 16 16 3Q17.5 1.5 19 3L21 5Q22.5 6.5 21 8L8 21 2 22ZM14 5 19 10M13 21H21',
  dot:'M4 12a8 8 0 1 0 16 0a8 8 0 1 0-16 0M12 11V16M12 8H12.1',
  bolt:'M13 2 4 14H11L10 22 20 9H13Z',eye:'M1.5 12Q12 -3 22.5 12Q12 27 1.5 12M15 12A3 3 0 1 1 9 12A3 3 0 0 1 15 12',
  zoom:'M20.5 20.5 16.5 16.5M18 10.5A7.5 7.5 0 1 1 3 10.5A7.5 7.5 0 0 1 18 10.5M7 10.5H14M10.5 7V14'
 };
 const icon=(name,size=19,extra='')=>`<svg class="ic ${extra}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${glyph[name]}"/></svg>`;
 const ib=(op,g,title,params='',cls='',size=18)=>`<button type="button" class="ib ${cls}" data-do="${op}" aria-label="${escape(title)}" title="${escape(title)}" ${params}>${icon(g,size)}</button>`;
 const {home:H,chapters:C,lessons:L,codes:P,media:M}=window.COURSE;
 const lookup=Object.fromEntries(L.map(a=>[a.id,a]));
 const media=(id,attr='')=>`<img alt="${escape(M[id].alt)}" src="${M[id].src}" decoding="async" ${attr}>`;

 const {materials:F,originals:O}=window.COURSE;
 const {find,shortcut}=window.workSearch;
 const sub=id=>Object.hasOwn(lookup,id)?lookup[id]:undefined;
 const ch=id=>C.find(c=>c.id===+id);
 const idURL=id=>'#lesson/'+id;
 const names=['🧭','🎯','📊','📝','🎨','🎓','⚙️','🧰'];
 const numCh=n=>`<span aria-hidden="true" class="emoji c${n}">${names[n-1]}</span>`;
 const labels=['新手','PPT','Excel','周报与会议','视觉创作','学习求职','飞书与 Skill','翻车急救'];
 const len=L.length;
 const prefix='doubao.workbench.v2.';
 const readStore=(key,def)=>{try{return JSON.parse(localStorage.getItem(prefix+key)??localStorage.getItem('doubao.guide.v1.'+key))??def}catch{return def}};
 const notice=`<span class="course-notice">${H.notice.replace('，','，<wbr>')}</span>`;
 function searchWidget(name,ph){
  const inLib=name==='libSearch';
  return `<div class="search-wrap"><div class="search-box">${icon('search',18)}<input id="${name}" type="search" autocomplete="off" spellcheck="false" placeholder="${ph}" aria-label="${ph}" ${inLib?`value="${escape(S.libQ)}"`:''} aria-controls="${name}-quick" aria-expanded="false" maxlength="128"><kbd>/</kbd>${ib(inLib?'clearLib':'clearQ','close','清空搜索','hidden','',15)}</div>
   <div id="${name}-quick" class="quick" aria-label="常用搜索" hidden>${shortcut.map(t=>`<button type="button" data-do="quick" data-for="${name}" data-query="${t}">${t}</button>`).join('')}</div></div>`;
 }
 function quick(input,show){
  if(!input)return;
  const on=!!show&&!input.value.trim();
  const list=el(input.id+'-quick');if(!list)return;
  list.hidden=!on;input.setAttribute('aria-expanded',String(on));
 }
 function updateSearch(input){
  const has=!!input.value.trim();
  $('kbd',input.parentNode).hidden=has;$('.ib',input.parentNode).hidden=!has;
  quick(input,document.activeElement===input);
  if(input.id==='libSearch'){S.libQ=input.value;fillLibrary()}else renderTree();
 }

 let persistent=true;
 function saveStore(key,val){try{localStorage.setItem(prefix+key,JSON.stringify(val))}catch{persistent=false}}
 const readSet=k=>{const v=readStore(k,[]);return new Set(Array.isArray(v)?v.filter(id=>sub(id)&&typeof id==='string'):[])};
 const S={done:readSet('done'),marks:readSet('marks'),recent:readStore('last',''),chapter:0,route:'home',curr:'',scene:0,stage:'after',page:0,
  libQ:'',libCh:0,drafts:Object.create(null),panel:'',view:null};
 const mq=matchMedia('(max-width: 960px)');
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');
 const book=$('#read'),side=el('side'),sheet=el('sheet'),viewer=el('viewer');
 let toastTimer=0;
 function tell(message){
  const n=el('live');clearTimeout(toastTimer);
  const parent=el('manual').open?el('manual'):viewer.open?viewer:sheet.open?sheet:document.body;
  if(n.parentElement!==parent)parent.append(n);
  n.textContent=message;n.classList.add('show');
  toastTimer=setTimeout(()=>{n.classList.remove('show')},2000);
 }
 function recoverLive(){
  let n=el('live');
  if(n&&n.parentElement!==document.body){document.body.append(n);n.classList.remove('show')}
 }
 const selected=(flag)=>flag?' is-on':'';
 const chips=(count)=>`<span class="count">${count}</span>`;
 const total=(ids)=>ids.filter(i=>S.done.has(i)).length;
 function initSide(){
  side.innerHTML=`<div class="side-head">
   <div class="brandline"><a class="brand" href="#home"><img src="assets/book.svg" alt="" width="38" height="38"><span>豆包工作</span><em>互动版</em></a>${ib('drawerClose','close','关闭课程目录','','only-mobile',22)}</div>
   ${searchWidget("finder","搜任务、课节或关键词")}
   <div id="progress"></div></div>
   <nav id="nav" aria-label="章节树"></nav><div id="resume"></div><div class="side-end">${notice}</div>`;
  progress();renderTree();resume();
 }
 function progress(){
  const n=S.done.size;
  el('progress').innerHTML=`<div><span>已掌握</span><span><b>${n}</b> / ${len} 节</span></div><div class="track" role="progressbar" aria-label="学习进度" aria-valuemin="0" aria-valuenow="${n}" aria-valuemax="${len}"><div style="width:${n/len*100}%"></div></div>`;
 }
 function resume(){
  const last=sub(S.recent);
  const next=last&&(S.done.has(last.id)?L.slice(L.indexOf(last)+1).concat(L).find(a=>!S.done.has(a.id)):last);
  el('resume').innerHTML=next&&S.route!=='lesson'?`<a href="${idURL(next.id)}" class="resume-link">${icon('clock',17)}<div><strong>继续学习 · ${next.id}</strong><p>${escape(next.title)}</p></div>${icon('right',15)}</a>`:
    `<button data-do="guide" class="foot-guide">${icon('book',18)}使用指南${icon('go',16)}</button>`;
 }
 const lessonLink=(id,full=false)=>{
  const a=sub(id),active=id===S.curr,done=S.done.has(id),audio=id==='5.1'&&(full?/耳机|金属|钛|听见细节|5[.]2/.test(el('finder').value):active&&location.hash==='#lesson/5.2');
  return `<a class="lesson-link${selected(active)}" href="${idURL(audio?'5.2':id)}"${active?' aria-current="page"':''} aria-label="${audio?'5.2':id} ${audio?'听见细节 · 钛金属耳机':escape(a.title)}${done?' 已掌握':''}"><span>${audio?'5.2':id}</span><span>${audio?'听见细节 · 钛金属耳机':escape(a.title)}${full?`<small>${escape(ch(a.ch).title)}</small>`:''}</span>${done?icon('tick',15,'finished'):''}</a>`;
 };
 function renderTree(scroll=false){
  const q=el('finder').value.trim(),nav=el('nav'),pos=nav.scrollTop;
  const f=el('finder').parentElement;
  $('kbd',f).hidden=!!q;$('button',f).hidden=!q;

  if(q){
   const results=find(q),templates=find(q,true);
   const useful=templates.find(p=>!p.lesson)||templates[0];
   const ids=results.length?results.map(x=>x.id):['1.3','2.1','3.4','5.1'];
   const label=results.length?`找到 ${results.length} 节`:templates.length?'可直接用指令库':'试试这些常用任务';
   nav.innerHTML=`<div class="nav-overline"><span aria-live="polite">${label}</span><button data-do="clearQ">返回目录</button></div>
    ${!results.length&&useful?`<a href="#prompt/${useful.id}" class="hit-command">${icon('lib',19)}<span>${escape(useful.title)}</span>${icon('arrow',15)}</a><div class="nav-overline">常用任务</div>`:''}
    <div class="hits">${ids.map(id=>lessonLink(id,true)).join('')}</div>
    ${templates.length?`<button data-do="searchLib" class="text-btn more-hits">${icon('lib',17)}查 ${templates.length} 条相关指令${icon('arrow',16)}</button>`:''}`;
   nav.scrollTop=0;return;
  }

  nav.innerHTML=`<a href="#home" class="home-link${selected(S.route==='home')}" ${S.route==='home'?'aria-current="page"':''}>${icon('home',19)}首页总览</a>
  <div class="nav-overline">课程目录 <span>${C.length} 大模块</span></div>
  ${C.map(c=>`<div class="branch c${c.id}"><button data-do="branch" data-id="${c.id}" aria-expanded="${S.chapter===c.id}" aria-controls="ch${c.id}" class="branch-title${selected(c.id===sub(S.curr)?.ch)}">
  ${numCh(c.id)}<span>${escape(c.title)}</span><small>${c.ids.length} 节</small>${icon('down',14)}</button>
  <div id="ch${c.id}" class="leaves"${S.chapter===c.id?'':' hidden'}>${c.ids.map(id=>lessonLink(id)).join('')}</div></div>`).join('')}`;
  nav.scrollTop=pos;
  if(scroll){
   const target=$('.lesson-link.is-on',nav)||$('.branch-title[aria-expanded="true"]',nav);
   if(target)keepVisible(target,nav);
  }
 }
 function keepVisible(item,frame){
  const b=item.getBoundingClientRect(),r=frame.getBoundingClientRect();
  if(b.top<r.top+5)frame.scrollTop-=r.top-b.top+20;
  if(b.bottom>r.bottom-5)frame.scrollTop+=b.bottom-r.bottom+20;
 }
 function empty(title,detail){
  return `<div class="empty">${icon('search',26)}<h3>${title}</h3><p>${detail}</p></div>`;
 }
 function bar(){
  const a=sub(S.curr);
  el('bar').innerHTML=`<div class="bar-frame">${ib('drawer','menu','打开课程目录','aria-controls="side" aria-expanded="false"','only-mobile',22)}
  <a href="#home" class="bar-title"><span class="desktop-name">精选实战工作台</span><span class="mobile-name"><img src="assets/book.svg" alt="" width="26" height="26">豆包工作</span></a>
  ${a?`<span class="crumb">${icon('right',15)}<a href="${idURL(ch(a.ch).ids[0])}">${escape(ch(a.ch).title)}</a></span>`:''}
  <div class="tool-group">${ib("mobileSearch","search","搜索实战课","","only-mobile",20)}
  <button class="stars" data-do="marks" aria-label="我的收藏">${icon('bookmark',18)}<span>我的收藏</span>${S.marks.size?chips(S.marks.size):''}</button>
  <a href="${S.route==='library'?'#home':'#library'}" class="lib-link" aria-label="${S.route==='library'?'返回首页':P.length+' 条指令库'}">${S.route==='library'?icon('back')+'首页总览':icon('lib')+'指令库'+chips(P.length)}</a></div></div>`;
 }
 function drawer(open){
  open=!!open&&mq.matches;document.body.classList.toggle('drawer-on',open);
  el('shade').hidden=!open;
  side.inert=mq.matches&&!open;el('paper').inert=open;
  const toggle=$('[data-do="drawer"]');
  if(toggle)toggle.setAttribute('aria-expanded',String(open));
  if(open){side.setAttribute('role','dialog');side.setAttribute('aria-modal','true');$('.brand',side).focus({preventScroll:true});renderTree(true)}
  else{side.removeAttribute('role');side.removeAttribute('aria-modal')}
 }




 const deck=Array.from({length:4},(_,i)=>'p'+(i+1));
 const samples=[
  {name:'明天要述职',ic:'screen',id:'2.1',pre:'周报原稿',post:'4 页个人年终述职',assets:deck,path:[['2.1','用周报做 4 页 PPT'],['2.2','没数字也能讲清贡献'],['2.4','只改难读的一页']]},
  {name:'下午交报表',ic:'report',id:'3.4',pre:'36 行月报',post:'年度全渠道经营看板',assets:['03'],path:[['3.4','生成交互经营看板'],['3.2','按列写计算公式'],['3.5','看懂渠道涨跌']]},
  {name:'刚开完会',ic:'chat',id:'4.4',pre:'会议原话',post:'会议待办',assets:['04'],path:[['4.4','把纪要拆成待办'],['7.1','从妙记到飞书表格'],['4.5','写一条好回复的催办']]},
  {name:'做小红书配图',ic:'photo',id:'5.1',pre:'生图指令',post:'琥珀浮光 · 豆包生图',assets:['scent','headset'],path:[['5.1','画出水晶香氛与耳机'],['5.3','排出竖图和方图'],['5.6','拆解一篇六图笔记']]},
  {name:'翻车急救',ic:'fix',id:'2.4',pre:'第 3 页初稿',post:'第 3 页精修稿',assets:['p3'],path:[['2.4','精修第 3 页对比'],['8.3','救回错位的排版'],['8.4','核实百分比和百分点']]}
 ];
 function captionButton(op,title,info,active=false){
  return `<button data-do="${op}" ${info} class="tab${selected(active)}" aria-pressed="${active}">${title}</button>`;
 }
 function pathControls(){
  return samples.map(({name,ic},n)=>`<button data-do="scene" data-id="${n}" aria-pressed="${n===S.scene}" class="scene${selected(n===S.scene)}">${icon(ic,18)}${name}</button>`).join('');
 }
 function pathRows(){
  return `<div class="route-header"><h2>${icon('route',18)}推荐路径</h2></div>
  <div class="route-list" aria-live="polite">${samples[S.scene].path.map(([id,title],i)=>`<a class="route" aria-label="${id} ${escape(title)}" href="${idURL(id)}"><span class="number">${i+1}</span><span class="route-text">${escape(title)}</span><span class="route-id">${id}</span>${icon('arrow',17)}</a>`).join('')}</div>`;
 }
 function table(body){
  return `<table aria-label="36 行月报教学数据">${body.split('\n').map((row,i)=>'<tr>'+row.split('\t').map(cell=>i?'<td>'+escape(cell)+'</td>':'<th>'+escape(cell)+'</th>').join('')+'</tr>').join('')}</table>`;
 }
 function original(n){
  if(n===4)return picture('draft',['draft','p3'],'初稿');
  if(n===2)return `<div class="quote-note"><div>${icon('chat',26)}会议原话</div><p>「${escape(P[24].defaults[0])}」</p></div>`;
  const key=n===1?'sales':'weekly',title=n===3?'Seedream 5.5 · 生图指令':n===1?'渠道月报 · 教学模拟':'产品增长周报 · 教学模拟';
  const txt=n===3?O['5.1']:F[key].body;
  return `<div class="raw raw${n}">
  <div class="raw-title"><b>${icon(n===1?'report':n===3?'spark':'book',17)}${title}</b><button data-do="${n===3?'original':'copyMat'}" data-key="${n===3?'5.1':key}">${icon('copy',15)}复制${n===3?'指令':'原稿'}</button></div>
  <div class="raw-scroll" tabindex="0">${n===1?table(txt):`<p>${escape(txt)}</p>`}</div></div>`;
 }

 function picture(key,group=[key],label='',cls=''){
  return `<button class="picture ${cls}" data-do="zoom" data-image="${key}" data-group="${group.join(',')}" aria-label="放大查看${escape(label||M[key].alt)}">${media(key)}<span class="zoom-chip">${icon('expand',16)}</span></button>`;
 }
 function gallery(){
  const n=S.scene,s=samples[n],after=S.stage==='after';
  const root=el('gallery');
  const current=n===0?S.page:0,key=s.assets[current];
  root.className='gallery gallery-'+n;
  root.innerHTML=`<div class="gal-picks">
  <div class="switch-pair">${captionButton('stage','原稿','data-mode="before"',!after)}${captionButton('stage','成品','data-mode="after"',after)}</div></div>
  <div class="stage ${after?'is-after':'is-before'}" data-swipe="gallery" tabindex="0" role="region" aria-label="${escape(after?s.post:s.pre)}">${after?picture(key,n===4?['draft','p3']:s.assets,s.post):original(n)}</div>
  ${n===0&&after?`<div class="film">
  ${ib('prevSlide','left','上一页 PPT','','round',18)}
  <div class="thumbnails">${deck.map((key,i)=>`<button data-do="slide" data-id="${i}" aria-label="第 ${i+1} 页 PPT" aria-pressed="${i===current}" class="mini${selected(current===i)}">${media(key)}</button>`).join('')}</div>
  <span id="folio" aria-live="polite"><b>${current+1}</b> / ${deck.length}</span>${ib('nextSlide','right','下一页 PPT','','round',18)}</div>`:
   `<div class="gal-info"><span>${after?escape(s.post):escape(s.pre)}</span><a href="${idURL(s.id)}">去学 ${s.id}${icon('arrow',16)}</a></div>`}`;

 }
 function goSlide(i){
  S.page=(i+deck.length)%deck.length;S.stage='after';
  const frame=$('#gallery .stage');
  if(!$('.film'))return gallery();
  frame.innerHTML=picture(deck[S.page],deck,samples[0].post);
  $$('.mini').forEach((b,index)=>{b.classList.toggle('is-on',index===S.page);b.setAttribute('aria-pressed',String(S.page===index))});
  el('folio').innerHTML=`<b>${S.page+1}</b> / ${deck.length}`;
 }


 function mapCards(){
  return C.map(c=>{
   const n=c.id,count=total(c.ids);
   return `<a class="map-card c${n}" data-id="${n}" href="${idURL(c.ids[0])}" aria-label="${escape(c.title)}，${c.ids.length} 节，从 ${c.ids[0]} 开始">
    <span class="paint">${window.drawArt(n)}</span>
    <span class="map-number">${count?`已掌握 ${count} / ${c.ids.length}`:c.ids.length+' 节'}</span>
    <span class="map-title">${escape(c.title)}</span>
    <span class="map-meta"><span class="outcome-long">${c.long}</span><span class="outcome-short">${c.short}</span>${icon('arrow',17)}</span>
   </a>`;
  }).join('');
 }
 function guideText(){
  return `<div class="info-book">
   <h3>从手上的任务开始</h3><p>点首页场景看成品，再点推荐路径进入课节。也可以点课程地图，或按 / 搜「画图」「做报表」。课节沿用飞书原编号。</p>
   <h3>用自己的材料练</h3><p>练习材料独立收在课节的折叠区。先下载示例或准备脱敏材料，再改蓝色指令卡里的内容。点击「复制」后，到豆包粘贴发送。网页本身不消耗豆包积分。</p>
   <p>指令库按用途收录 ${P.length} 条模板，覆盖飞书 48 节的任务。标有「实测原版」的按钮可单独复制当时的完整指令。插图里的模拟数据只供练习。2.1 可下载无字底图与成稿，3.4 可直接打开交互看板，5.1 可切换香氛和耳机两种材质。</p>
   <h3>换设备时带走进度</h3>
   <div class="private">${icon('lock',18)}<p>进度和收藏存在当前浏览器。填写内容只在这次打开期间保留，刷新即清空。进度文件不含练习输入。</p></div>
   <div class="transfer"><button class="btn" data-do="export">${icon('save',16)}导出进度</button><button class="btn quiet" data-do="import">${icon('open',16)}导入进度</button><input id="progressFile" accept="application/json,.json" type="file" hidden></div>
   <p class="subtle">导入只合并精选课里的进度与收藏。</p></div>`;
 }

 function home(){
  book.className='home';
  book.innerHTML=`<div class="canvas">
   <div class="hero">
    <div class="guide">
     <h1>今天你要<span class="underline">交什么<svg viewBox="0 0 170 17" preserveAspectRatio="none" aria-hidden="true"><path d="M2 13Q74 -5 166 7" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/><path d="M63 13Q119 6 163 10" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round"/></svg></span>？<svg class="twinkle" viewBox="0 0 50 52" aria-hidden="true"><path fill="currentColor" d="M19 7 Q20 25 37 27 Q20 28 19 47Q17 28 1 27Q17 25 19 7"/><path fill="#69bafc" d="M38 0Q39 8 47 9Q39 10 38 18Q37 10 29 9Q37 8 38 0"/></svg></h1>
     <div id="scenes" aria-label="选择今天要完成的任务">${pathControls()}</div>
     <section id="path">${pathRows()}</section>
    </div>
    <section id="gallery" class="gallery" aria-label="实测成品与原稿对比"></section>
   </div>
   <section class="map"><div class="section-line"><h2>课程地图</h2><span>${C.length} 大模块 <i></i> ${len} 节精选</span></div>
   <div class="map-grid">${mapCards()}</div></section>
   <footer>${notice}</footer>
  </div>`;
  gallery();
 }
 function openPanel(kind){
  recoverLive();
  let html='',title='';
  const indexCards=(items)=>items.map(id=>`<a href="${idURL(id)}"><b>${id}</b><span>${escape(sub(id).title)}</span>${S.done.has(id)?icon('tick',18,'finished'):icon('right',16)}</a>`).join('');
  if(kind==='guide'){
   title='使用指南'; html=guideText();
  }else if(kind==='marks'){
   title='我的收藏';
   html=S.marks.size?`<div class="page-rows">${indexCards([...S.marks].reverse())}</div>`:`<div class="empty">${icon('bookmark',35)}<h3>把常用的课放在这里</h3><p>打开任一课节，点标题旁的收藏图标。</p><a class="btn" href="#lesson/1.1">从第一节开始${icon('arrow',17)}</a></div>`;
  }
  S.panel=kind;
  sheet.innerHTML=`<div class="sheet-head"><h2 id="sheetTitle">${escape(title)}</h2>${ib('closeSheet','close','关闭面板','','',22)}</div><div class="sheet-body">${html}</div>`;
  if(!sheet.open)sheet.showModal();
  document.body.classList.add('sheet-open');sheet.scrollTop=0;
 }
 function closePanel(){
  recoverLive();if(sheet.open)sheet.close();S.panel='';document.body.classList.remove('sheet-open');
 }




 const slot=/【([^】\n]+)】/g;
 const slotList=p=>[...p.body.matchAll(slot)].map(m=>m[1]);
 const fieldName=(_,s)=>({'6':'页码','50':'字数上限','300':'字数上限','粘贴':'原文','11 月与 12 月':'对比月份','粘贴或附文件':'研究材料','8 分钟':'汇报时长','设计稿延期一天':'练习场景','.pptx/.xlsx/.docx':'文件格式'})[s]||s;
 const entry=(p,n)=>S.drafts[p.id]?.[n]??p.defaults[n]??'';
 const dirty=p=>slotList(p).some((k,n)=>entry(p,n)!==(p.defaults[n]??''));
 const filledCount=p=>slotList(p).filter((k,i)=>entry(p,i).trim()).length;
 function value(p,k,i){
  let v=entry(p,i).trim();
  if(/^\d+$/.test(v)&&p.id===5)v+=k==='页数'?' 页':k==='时长'?' 分钟':'';
  if(['页码','页数'].includes(k)&&p.id!==5)v=v.replace(/^第?\s*(\d+)\s*页$/,'$1');
  return v;
 }
 function compose(p,html=false){
  let i=0,pos=0,str='';
  const txt=t=>html?escape(t):t;
  for(const m of p.body.matchAll(slot)){
   const v=value(p,m[1],i);
   str+=txt(p.body.slice(pos,m.index));
   str+=html?`<mark data-mark="${i}" class="${v?'filled':''}">${escape(v||m[0])}</mark>`:v||m[0];
   pos=m.index+m[0].length;i++;
  }
  return str+txt(p.body.slice(pos));
 }
 const plain=p=>compose(p),marked=p=>compose(p,true);

 function fieldBoxes(p){
  const slots=slotList(p);
  if(!slots.length)return '';
  return `<div class="fields" data-size="${slots.length}">${slots.map((s,i)=>{
   const name=fieldName(p,s,i);
   const wide=(p.id===27||p.id===28)&&i>1||/材料|粘贴|附件|文件 A|原稿|会议记录|正文文件|原句|群聊|记录|片段|经历|批注|口语|简报|内容/.test(s)||s.length>=10||slots.length===1||p.lesson==='2.2'||[23,25].includes(p.id)&&i===slots.length-1;
   let example=({'岗位':'例如产品增长运营','旧稿':'粘贴修改前的一句话','新版':'粘贴修改后的一句话','场合':'例如季度复盘会','谁':'例如部门负责人','成品':'例如个人述职 PPT','页数':'例如 4','材料':'粘贴材料或写明附件名','主色':'例如克莱因蓝','强调色':'例如亮绿','页码':'例如 3','起止日期':'例如 3 月 1 日至 7 日','粘贴':'在这里粘贴原文','要确认的问题':'填写想确认的问题'})[name]||(/^\d+$/.test(s)?'例如 '+s:wide?'输入或粘贴内容':'填写'+name);
   return `<label class="field ${wide?'wide':''}"><span>${escape(name)}</span><textarea data-input="${i}" data-id="${p.id}" spellcheck="false" autocomplete="off" rows="1" placeholder="${escape(example)}">${escape(entry(p,i))}</textarea></label>`;
  }).join('')}</div>`;
 }
 function copyBtn(p,cls=''){
  return `<button data-do="copy" data-id="${p.id}" class="copy-btn ${cls}" aria-label="复制${escape(p.title)}">${icon('copy',16)}<span>复制</span></button>`;
 }
 function promptBox(p,inLib=false){
  const slots=slotList(p),filled=dirty(p);
  return `<section class="command ${slots.length?'editable':'plain'}" data-prompt="${p.id}">
   <div class="cmd-head"><h3>${icon("copy",18)}${inLib?"套用指令":"复制到豆包"}</h3>${copyBtn(p)}</div>
   ${slots.length?`<div class="prompt-lead"><span>${icon('edit',15)}${p.defaults.length?'示例已填好，改动后实时更新':'填入内容，指令实时更新'}</span><button data-do="reset" data-id="${p.id}" ${filled?'':'disabled'}>${icon('reset',14)}重置</button></div>`:''}
   ${fieldBoxes(p)}
   <div class="preview${slots.length?' has-fields':''}">
   ${slots.length?`<div class="preview-label"><span>${icon('spark',16)}指令预览</span><small data-filled>${filledCount(p)} / ${slots.length} 已填</small></div>`:''}
   <pre class="prompt-txt ${p.body.includes('\t')?'keep-tabs':''}" tabindex="0">${marked(p)}</pre></div>
   ${slots.length?`<div class="cmd-bottom"><span>${icon('lock',14)}填空仅本次保留</span>${copyBtn(p,'outline-copy')}</div>`:''}
   </section>`;
 }
 function grow(t){t.style.height='auto';t.style.height=Math.min(184,Math.max(41,t.scrollHeight+2))+'px'}
 function refreshPrompt(id,container){
  const p=P[id],slots=slotList(p);
  const pre=$('.prompt-txt',container);
  pre.innerHTML=marked(p);
  $('.prompt-lead button',container).disabled=!dirty(p);
  $('[data-filled]',container).textContent=`${filledCount(p)} / ${slots.length} 已填`;
  const row=container.closest('.lib-row');if(row)$('.lib-blurb',row).textContent=plain(p).slice(0,130);
 }
 function reset(id,node){
  delete S.drafts[id];
  const box=node.closest('[data-prompt]');
  $$('textarea',box).forEach((t,n)=>{t.value=entry(P[id],n);grow(t)});
  refreshPrompt(id,box);tell(P[id].defaults.length?'已恢复推荐值':'已清空填写内容');
 }
 async function copyText(text,btn){
  let ok=false;
  if(navigator.clipboard?.writeText){
   try{await navigator.clipboard.writeText(text);ok=true}catch{}
  }
  if(!ok){
   const focused=document.activeElement,t=document.createElement('textarea');
   t.value=text;t.className='clipboard-bridge';t.setAttribute('readonly','');
   (sheet.open?sheet:document.body).append(t);
   t.focus({preventScroll:true});t.select();t.setSelectionRange(0,text.length);
   try{ok=document.execCommand('copy')}catch{}
   t.remove();focused?.focus({preventScroll:true});
  }
  if(!ok){
   const dlg=el('manual');dlg.innerHTML=`<div class="sheet-head"><h2>请手动复制</h2>${ib('closeManual','close','关闭')}</div><p>浏览器没有授予剪贴板权限，请长按或用快捷键复制选中的内容。</p><textarea readonly></textarea>`;
   $('textarea',dlg).value=text;dlg.showModal();$('textarea',dlg).select();return;
  }
  tell('已复制 ✓');
  if(btn.classList.contains('copy-btn')){
   clearTimeout(btn._timer);btn.classList.add('copied');btn.innerHTML=icon('tick',16)+'<span>已复制</span>';
   btn._timer=setTimeout(()=>{btn.classList.remove('copied');btn.innerHTML=icon('copy',16)+'<span>复制</span>'},1800);
  }
 }

 function mastered(a){
  return `<button data-do="master" class="master${selected(S.done.has(a.id))}" aria-pressed="${S.done.has(a.id)}"><span>${icon('tick',14)}</span>${S.done.has(a.id)?'已掌握':'标为已掌握'}</button>`;
 }
 function flags(a){
  const on=S.marks.has(a.id);
  return `${ib('star','bookmark',on?'取消收藏':'收藏本节',`aria-pressed="${on}"`,selected(on),20)}${mastered(a)}`;
 }
 function switchLesson(l,prev=false){
  const op=prev?'上':'下';
  return l?`<a class="go-lesson ${prev?'prev-lesson':'next-lesson'}" href="${idURL(l.id)}">${icon(prev?'back':'arrow',21)}<div><small>${op}一节 · ${l.id}</small><span>${escape(l.title)}</span></div></a>`:`<a class="go-lesson ${prev?'prev-lesson':'next-lesson'}" href="#home">${icon('home',21)}<div><small>${prev?'课程起点':'课程结束'}</small><span>返回首页总览</span></div></a>`;
 }

 function download(k){
  const m=F[k],file=m.title+'.'+m.format,csv=m.format==='csv';
  const text=csv?m.body.split('\n').map(row=>row.split('\t').map(cell=>/[",\r\n]/.test(cell)?'"'+cell.replaceAll('"','""')+'"':cell).join(',')).join('\r\n')+'\r\n':m.body;
  const blob=new Blob([csv?'\ufeff':'',text],{type:csv?'text/csv;charset=utf-8':'text/plain;charset=utf-8'});
  const url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download=file;document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),5000);
 }
 function handout(a){
  if(!a.materials.length)return '';
  return `<details class="packet"><summary><span>📎 同款练习材料</span><small>${a.materials.map(k=>F[k].title).join(' · ')}</small>${icon('down',18)}</summary>
   ${a.materials.map(k=>`<div class="attachment" data-mat="${k}"><div class="file-actions"><b>${escape(F[k].title)}</b><button data-do="copyMat" data-key="${k}">${icon('copy',15)}复制${k==='sales'?'表格':''}</button><button data-do="saveMat" data-key="${k}">${icon('save',15)}下载 .${F[k].format}</button></div>
    ${k==='formula'?'<p>依次对应 F2、I2、G2 和 J2，渠道负责人需另备「渠道表」。</p>':''}
    <div tabindex="0" class="packet-text">${k==='sales'?table(F[k].body):`<pre>${escape(F[k].body)}</pre>`}</div></div>`).join('')}</details>`;
 }

 function downloads(a){
   const dl=(href,name,label)=>`<a class="take-file" download="${name}" href="${href}">${icon('save',15)}${label}</a>`;
   let row='';
   if(a.id==='2.1')row=dl(M.cover.src,'钴蓝玻璃-封面无字底图.png','下载封面底图')+dl('assets/examples/growth-report.pptx','2026个人年度述职-教学模拟.pptx','下载 4 页 PPTX');
   if(a.id==='3.4')row=`<a class="take-file primary-file" href="assets/examples/dashboard.html" target="_blank" rel="noopener">${icon('report',16)}打开交互看板</a>`+dl('assets/examples/dashboard.html','年度全渠道经营看板-教学模拟.html','下载 HTML');
   if(a.id==='5.1'){
    const b=a.figures[0]==='headset',v=b?'听见细节':'琥珀浮光';
    row=dl(M[a.figures[1]].src,v+'-原图.webp','下载无字原图')+dl(M[a.figures[0]].src,v+'-排版.webp','下载排版示例')
   }
   if(a.id==='5.3')row=dl(M.scent.src,'琥珀浮光-竖版.webp','下载竖版')+dl(M.square.src,'琥珀浮光-方版.webp','下载方版');
   return row?'<div class="take-row">'+row+'</div>':''
 }
 function artFor(a){
  const group=a.figures,lead=group[0],isDeck=a.id==='2.1',g=isDeck?deck:group,photo=a.id==='5.1';
  const label=isDeck?'浏览 4 页 PPT':a.id==='5.6'?'逐张看六图分镜':M[lead].alt;
  const notes=lead==='note1';
  return `<div class="figure ${photo?'vertical-img photo-'+lead:''}">
   ${notes?`<div class="note-grid">${group.map(k=>picture(k,group)).join('')}</div>`:picture(lead,g)}
   <div class="figcap"><button data-do="zoom" data-image="${lead}" data-group="${g.join(',')}">${icon('zoom',15)}${escape(label)}</button>
    ${group.length>1&&!notes?`<button class="extra-link" data-do="zoom" data-image="${group[1]}" data-group="${group.join(',')}">${isDeck?'操作截图':a.id==='3.4'?'季度与原稿':photo?'看无字原图':a.id==='2.4'?'逐张对照':a.id==='5.3'?'逐张查看':'更多配图'}${icon('right',14)}</button>`:''}</div></div>`;
 }
 function editing(a,k){
  if(a.prompts.length===1||a.id==='5.1')return promptBox(P[k]);
  const names=['精简文字','还原排版','统一配色','图片压字'];
  return `<div class="prompt-anchors" aria-label="问题类型">${a.prompts.map((id,i)=>`<button data-do="variant" data-id="${id}" aria-pressed="${id===k}">${names[i]}</button>`).join('')}</div>${promptBox(P[k])}`;
 }
 function lesson(base,k=base.prompts[0]){
  const c=ch(base.ch),index=L.indexOf(base),demo=base.id==='5.1',alt=demo&&k===28;
  const a=alt?{...base,...window.COURSE.headphones}:base;
  const originalKey=alt?'5.2':a.id;
  book.className='lesson c'+a.ch;
  book.innerHTML=`<div class="canvas reading">
   <div class="lesson-meta">
    <a class="chapter-door" href="${idURL(c.ids[0])}">${numCh(a.ch)}${escape(c.title)}</a>
    <div class="flags">${flags(a)}</div>
   </div>
   <h1 class="lesson-heading"><span>${originalKey}</span>${escape(alt?a.title:base.title).replace(/4 页述职 PPT|Excel 公式|Seedream|Skill/g,x=>`<strong>${x}</strong>`)}</h1>
   ${demo?`<div class="case-tabs" aria-label="切换生图案例">${[[27,'琥珀浮光','scent'],[28,'听见细节','headset']].map(([id,text,key])=>`<button type="button" data-do="variant" data-id="${id}" aria-pressed="${id===k}">${media(key)}<span>${text}<small>${id===27?'5.1 水晶香氛':'5.2 钛金属耳机'}</small></span></button>`).join('')}</div>`:''}
   <div class="lesson-layout">
    <div class="read-left">
     <section class="result card">
      <div class="result-heading"><h2>${icon('eye',20)}先看结果</h2><button class="mobile-jump" data-do="jump">直达指令${icon('down',16)}</button></div>
      <p>${escape(a.result)}</p>
      ${artFor(a)}${downloads(a)}
     </section>
     <section class="steps card"><h2>${icon('list',20)}3 步实操</h2><ol>${a.steps.map((s,n)=>`<li><span>${n+1}</span><p>${escape(s)}</p></li>`).join('')}</ol></section>
     ${handout(a)}
    </div>
    <div class="read-right">
     <div id="composer">${editing(a,k)}</div>
     ${O[originalKey]?`<div class="as-made"><button data-do="original" data-key="${originalKey}">${icon('copy',15)}复制实测原版</button><span>${demo?(alt?'钛金属耳机原话':'水晶香氛原话'):a.id==='2.1'?'第一轮，另附底图':'第一轮，另附月报'}</span></div>`:''}
     <aside class="tip"><h3>${icon('tip',18)}这样改</h3><p>${escape(a.tip)}</p></aside>
    </div>
   </div>
   <div class="reading-finish"><span>第 ${index+1} 节 <i></i> 共 ${len} 节</span><div class="endflag">${mastered(a)}</div></div>
   <nav class="lessons-foot" aria-label="课节切换">${switchLesson(L[index-1],true)}${switchLesson(L[index+1])}</nav>
  </div>`;
  $$('textarea',book).forEach(grow);
 }

 function toggleMaster(){
  const id=S.curr;
  if(!sub(id))return;
  if(S.done.has(id))S.done.delete(id);else S.done.add(id);
  saveStore('done',[...S.done]);progress();renderTree();resume();
  $$('.master').forEach(e=>{e.outerHTML=mastered(sub(id))});
  tell(!persistent?'当前浏览器仅临时记住进度':S.done.has(id)?(S.done.size===len?`${len} 节全部掌握 ✓`:`已掌握 ${S.done.size} / ${len} 节 ✓`):'已取消打卡');
 }
 function toggleStar(){
  if(S.marks.has(S.curr))S.marks.delete(S.curr);else S.marks.add(S.curr);
  saveStore('marks',[...S.marks]);$('.flags').innerHTML=flags(sub(S.curr));bar();
  tell(S.marks.has(S.curr)?'已加入我的收藏':'已取消收藏');
 }


 function library(){
  book.className='library';
  book.innerHTML=`<div class="canvas">
   <div class="lib-hero"><div><h1>实战指令库</h1><p>覆盖飞书 48 节用法，带填空的模板可以直接改。</p></div>
   ${searchWidget('libSearch','搜索指令或任务')}</div>
   <div class="filters" aria-label="按用途筛选"></div><div id="libCount" aria-live="polite"></div><div id="libraryRows"></div>
   <div class="lib-footer"><button data-do="top" class="btn quiet">回到顶部</button></div>
   </div>`;
  filterUI();updateSearch(el('libSearch'));
 }
 function filterUI(){
  $('.filters').innerHTML=['全部',...labels].map((s,i)=>captionButton('filter',s,`data-id="${i}"`,S.libCh===i)).join('');
 }
 function fillLibrary(){
  let rows=find(S.libQ,true,S.libCh),note='';
  if(!rows.length&&S.libCh){
   rows=find(S.libQ,true);note='其他分类的相关结果';
  }
  if(!rows.length){rows=P.filter(p=>!S.libCh||S.libCh===p.ch).slice(0,5);note='试试这些常用指令'}
  el('libCount').innerHTML=`<span>${note||'共'} <b>${rows.length}</b> 条</span>${S.libCh||S.libQ?'<button data-do="resetLib">重置筛选</button>':''}`;
  el('libraryRows').innerHTML=rows.map(p=>{
   const slots=slotList(p),title=p.title;
   return `<article class="lib-row c${p.ch}" data-row="${p.id}">
    <div class="lib-short">
    <button data-do="details" data-id="${p.id}" aria-expanded="false" aria-controls="lp${p.id}">
     <span class="lib-meta">${numCh(p.ch)}${escape(labels[p.ch-1])} <span>·</span> 飞书 ${p.origin}</span>
     <strong>${escape(title)}</strong>
     <span class="lib-blurb">${escape(plain(p).slice(0,130))}</span>
    </button>
    <div class="row-act">${copyBtn(p)}<button data-do="details" data-id="${p.id}" aria-expanded="false" aria-controls="lp${p.id}">${slots.length?`填空 ${slots.length}`:'查看'}${icon('down',15)}</button></div></div>
    <div id="lp${p.id}" class="lib-full" hidden></div></article>`;
  }).join('');
 }
 function showPrompt(id){
  const p=P[id],target=el('lp'+id),row=target.closest('.lib-row');
  if(target.hidden){
   target.innerHTML=promptBox(p,true)+(p.lesson?`<a href="${idURL(p.id===28?'5.2':p.lesson)}" class="text-btn">看第 ${p.id===28?'5.2':p.lesson} 节实操${icon('arrow',16)}</a>`:'');
   target.hidden=false;$$('textarea',target).forEach(grow);
  }else{target.hidden=true;target.innerHTML=''}
  $$('[data-do="details"]',row).forEach(b=>b.setAttribute('aria-expanded',String(!target.hidden)));
  row.classList.toggle('expanded',!target.hidden);
 }

 function openView(img,group){
  const keys=group.split(',').filter(x=>M[x]);
  if(!keys.includes(img))return;
  S.view={keys,i:keys.indexOf(img),scale:1};
  viewer.innerHTML=`<div class="viewbar"><h2></h2><div class="view-tools">${ib('zoomOut','minus','缩小')}<button data-do="fit" class="scale-mark" title="适合窗口"></button>${ib('zoomIn','plus','放大')}${ib('closeView','close','关闭大图','','',24)}</div></div>
   <div class="light-stage" data-swipe="viewer"><div class="light-scroll"><button class="light-image" data-do="magnify" aria-label="切换大图缩放"></button></div></div>
   <div class="view-bottom">${ib('viewLeft','left','上一张','','round',20)}<span class="position" aria-live="polite"></span>${ib('viewRight','right','下一张','','round',20)}</div>`;
  viewer.showModal();document.body.classList.add('zoom-open');updateView(0);
  $('[data-do="closeView"]',viewer).focus();
 }
 function updateView(by){
  const v=S.view;if(!v)return;
  const n=v.keys.length;v.i=(v.i+by+n)%n;
  const k=v.keys[v.i];
  $('h2',viewer).textContent=M[k].alt;
  $('.position',viewer).textContent=`${v.i+1} / ${n}`;
  $$('.view-bottom button',viewer).forEach(b=>b.hidden=n===1);
  $('.light-image',viewer).innerHTML=media(k,'draggable="false"');
  zoomTo(1);
 }
 function zoomTo(value){
  const v=S.view;
  if(!v)return;
  v.scale=Math.min(5,Math.max(1,value));
  const parent=$('.light-scroll',viewer),box=$('.light-image',viewer),ratio=v.scale;
  const px=(parent.scrollLeft+parent.clientWidth/2)/Math.max(1,box.clientWidth),py=(parent.scrollTop+parent.clientHeight/2)/Math.max(1,box.clientHeight);
  box.style.setProperty('--zoom',ratio);
  box.classList.toggle('expanded',ratio>1);
  parent.scrollLeft=px*box.clientWidth-parent.clientWidth/2;
  parent.scrollTop=py*box.clientHeight-parent.clientHeight/2;
  $('.scale-mark',viewer).textContent=ratio===1?'适屏':Math.round(ratio*100)+'%';
  $('[data-do="zoomOut"]',viewer).disabled=ratio===1;
  $('[data-do="zoomIn"]',viewer).disabled=ratio>=5;
 }
 function closeView(){
  const page=S.view?.keys?.join(',')===deck.join(',')?S.view.i:null;
  if(viewer.open)viewer.close();S.view=null;document.body.classList.remove('zoom-open');
  if(page!==null&&S.route==='home'&&S.scene===0&&S.stage==='after'&&$('.film')&&page!==S.page){
   goSlide(page);$('.stage .picture')?.focus({preventScroll:true});
  }
 }
 function exportProgress(){
  const out={format:'db-course-progress-v1',done:[...S.done],marks:[...S.marks]};
  const url=URL.createObjectURL(new Blob([JSON.stringify(out)],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download='豆包工作-我的学习进度.json';a.click();
  setTimeout(()=>URL.revokeObjectURL(url),4000);
 }
 async function importProgress(elm){
  const file=elm.files?.[0];if(!file)return;
  try{
   if(file.size>65536)throw Error('file');
   const d=JSON.parse(await file.text());
   if(d?.format!=='db-course-progress-v1'||![d.done,d.marks].every(a=>Array.isArray(a)&&a.every(id=>typeof id==='string'&&P.some(p=>p.origin===id))))throw Error('type');
   for(const key of ['done','marks']){
    d[key].filter(sub).forEach(id=>S[key].add(id));saveStore(key,[...S[key]]);
   }
   progress();renderTree();resume();bar();
   if(S.curr){$('.flags').innerHTML=flags(sub(S.curr));$('.endflag').innerHTML=mastered(sub(S.curr))}
   if(S.route==='home')$('.map-grid').innerHTML=mapCards();
   tell(persistent?'进度与收藏已合并 ✓':'已合并，当前浏览器仅临时保存');
  }catch{tell('请选用本课程导出的进度文件')}
  elm.value='';
 }


 function route(){
  closePanel();closeView();drawer(false);
  const dest=location.hash.slice(1),secondCase=dest==='lesson/5.2',id=secondCase?'5.1':dest.startsWith('lesson/')?dest.slice(7):'';
  if(dest==='read'){book.focus();return}
  const legacy=!sub(id)&&id?P.find(p=>p.origin===id):null;
  const command=/^prompt\/\d{1,2}$/.test(dest)?P[Number(dest.slice(7))]:legacy;
  S.curr=sub(id)?id:'';
  S.route=S.curr?'lesson':dest==='library'||command?'library':'home';
  if(S.curr){
   const a=sub(id);S.chapter=a.ch;S.recent=id;saveStore('last',id);lesson(a,secondCase?28:undefined);
  }else if(S.route==='library'){
   if(command){S.libQ='';S.libCh=0}
   library();
  }else{S.chapter=0;home()}
  el('finder').value='';quick(el('finder'),false);bar();progress();renderTree(true);resume();
  document.title=(secondCase?'5.2 '+window.COURSE.headphones.title+' · ':S.curr?S.curr+' '+sub(S.curr).title+' · ':S.route==='library'?'实战指令库 · ':'')+H.title;
  book.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});
  if(command){showPrompt(command.id);$(`[data-row="${command.id}"]`).scrollIntoView({block:'start'})}
 }


 function jumpTop(){window.scrollTo({top:0,behavior:reduce.matches?'instant':'smooth'})}
 function control(b){
  const d=b.dataset,id=Number(d.id);
  switch(d.do){
   case 'branch':{
    S.chapter=S.chapter===id?0:id;renderTree();
    const updated=$(`.branch-title[data-id="${id}"]`);updated.focus({preventScroll:true});
    const frame=el('nav'),box=updated.parentElement.getBoundingClientRect(),host=frame.getBoundingClientRect();
    if(S.chapter===id&&box.bottom>host.bottom)frame.scrollTop+=Math.max(0,Math.min(box.top-host.top-9,box.bottom-host.bottom+12));
    break;
   }
   case 'clearQ':el('finder').value='';el('finder').blur();quick(el('finder'),false);renderTree(true);break;
   case 'mobileSearch':drawer(true);el('finder').focus();break;
   case 'quick':{
    const t=el(d.for);t.value=d.query;quick(t,false);updateSearch(t);t.blur();break;
   }
   case 'searchLib':{
    S.libQ=el('finder').value.trim();S.libCh=0;
    if(location.hash==='#library')route();else location.hash='library';break;
   }
   case 'drawer':drawer(true);break;
   case 'drawerClose':drawer(false);$('[data-do="drawer"]')?.focus({preventScroll:true});break;
   case 'scene':{
    S.scene=id;S.stage='after';S.page=0;
    $$('#scenes button').forEach((x,i)=>{x.classList.toggle('is-on',i===id);x.setAttribute('aria-pressed',String(i===id))});
    el('path').innerHTML=pathRows();gallery();break;
   }
   case 'stage':S.stage=d.mode;gallery();$('#gallery [data-mode="'+d.mode+'"]').focus({preventScroll:true});break;
   case 'variant':{
    if(S.curr==='5.1'&&(id===27||id===28)){
     if(b.getAttribute('aria-pressed')==='true')break;
     const next=id===28?'5.2':'5.1';
     history.replaceState(null,'',idURL(next));
     document.title=next+' '+(id===28?window.COURSE.headphones.title:sub('5.1').title)+' · '+H.title;
     lesson(sub('5.1'),id);renderTree();$('.case-tabs [aria-pressed=true]').focus({preventScroll:true});
     break
    }
    el('composer').innerHTML=editing(sub(S.curr),id);
    $$('textarea',book).forEach(grow);
    $('.prompt-anchors [aria-pressed=true]').focus({preventScroll:true});break;
   }
   case 'copyMat':copyText(F[d.key].body,b);break;
   case 'saveMat':download(d.key);break;
   case 'original':copyText(O[d.key],b);break;
   case 'prevSlide':goSlide(S.page-1);break;
   case 'nextSlide':goSlide(S.page+1);break;
   case 'slide':goSlide(id);break;
   case 'zoom':openView(d.image,d.group);break;
   case 'viewLeft':updateView(-1);break;
   case 'viewRight':updateView(1);break;
   case 'zoomIn':zoomTo(S.view.scale+.5);break;
   case 'zoomOut':zoomTo(S.view.scale-.5);break;
   case 'magnify':zoomTo(S.view.scale===1?2.5:1);break;
   case 'fit':zoomTo(1);break;
   case 'closeView':closeView();break;
   case 'guide':case 'marks':openPanel(d.do);break;
   case 'closeSheet':closePanel();break;
   case 'closeManual':el('manual').close();break;
   case 'export':exportProgress();break;
   case 'import':el('progressFile').click();break;
   case 'reset':reset(id,b);break;
   case 'copy':copyText(plain(P[id]),b);break;
   case 'jump':$('#composer',book)?.scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'});break;
   case 'master':toggleMaster();break;
   case 'star':toggleStar();break;
   case 'details':showPrompt(id);break;
   case 'clearLib':case 'resetLib':
    if(d.do==='resetLib')S.libCh=0;
    el('libSearch').value=S.libQ='';el('libSearch').focus();filterUI();updateSearch(el('libSearch'));break;
   case 'filter':S.libCh=id;filterUI();fillLibrary();break;
   case 'top':jumpTop();break;
  }
 }
 let drag=null,ignoreClickBefore=0;
 document.addEventListener('touchstart',e=>{
  const target=e.target.closest('[data-swipe]');
  if(e.touches.length!==1||!target||target.classList.contains('is-before')||S.view?.scale>1){drag=null;return}
  const t=e.touches[0];drag=[t.clientX,t.clientY,target.dataset.swipe];
 },{passive:true});
 document.addEventListener('touchcancel',()=>drag=null,{passive:true});
 document.addEventListener('touchend',e=>{
  if(!drag)return;
  const [x,y,kind]=drag;drag=null;
  const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;
  if(Math.abs(dx)<42||Math.abs(dy)>Math.abs(dx)*.65)return;
  const diff=dx>0?-1:1;
  if(kind==='viewer') updateView(diff);
  else if(S.scene===0&&S.stage==='after')goSlide(S.page+diff);
  ignoreClickBefore=performance.now()+160;
 },{passive:true});
 document.addEventListener('click',e=>{
  if(performance.now()<ignoreClickBefore&&e.target.closest('[data-swipe]')){e.preventDefault();return}
  if(e.target===sheet&&e.clientX<sheet.getBoundingClientRect().left){closePanel();return}
  const link=e.target.closest('a[href^="#"]');
  if(link&&!e.metaKey&&!e.shiftKey&&!e.ctrlKey){
   const href=link.getAttribute('href');
   if(href==='#read'){e.preventDefault();book.focus();return}
   if(sheet.open)closePanel();
   if(document.body.classList.contains('drawer-on'))drawer(false);
   if(location.hash===href){e.preventDefault();route()}
   return;
  }
  const b=e.target.closest('[data-do]');if(!b||b.disabled)return;
  e.preventDefault();control(b);
 });

 document.addEventListener('focusin',e=>{
  const parent=e.target.closest('.search-wrap');
  $$('.search-wrap').forEach(w=>{if(w!==parent||e.target.matches('input'))quick($('input',w),w===parent)});
 });
 document.addEventListener('pointerdown',e=>{
  $$('.search-wrap').forEach(w=>quick($('input',w),w.contains(e.target)&&!!e.target.closest('input,.quick')));
 });
 document.addEventListener('input',e=>{
  const t=e.target;
  if(t.id==='finder'||t.id==='libSearch'){updateSearch(t);return}
  if(t.matches('textarea[data-input]')){
   const i=+t.dataset.input,id=+t.dataset.id;
   (S.drafts[id]??=[])[i]=t.value;grow(t);refreshPrompt(id,t.closest('[data-prompt]'));
  }
 });
 let winUpdate;
 window.addEventListener('resize',()=>{cancelAnimationFrame(winUpdate);winUpdate=requestAnimationFrame(()=>$$('textarea[data-input]').forEach(grow))});

 document.addEventListener('change',e=>{if(e.target.id==='progressFile')importProgress(e.target)});
 function focusSearch(){
  if(S.route==='library'&&!document.body.classList.contains('drawer-on')){jumpTop();el('libSearch').focus();el('libSearch').select();return}
  drawer(true);el('finder').focus();el('finder').select();
 }
 document.addEventListener('keydown',e=>{
  if(e.isComposing||el('manual').open)return;
  const k=e.key;
  if(viewer.open){
   if(k==='ArrowRight'||k==='ArrowLeft'){e.preventDefault();updateView(k==='ArrowRight'?1:-1)}
   if(k==='+'||k==='=')zoomTo(S.view.scale+.5);
   if(k==='-')zoomTo(S.view.scale-.5);
   return;
  }
  if(sheet.open)return;
  if(k==='Escape'){
   const opened=$('.quick:not([hidden])');
   if(opened){e.preventDefault();quick($('input',opened.parentNode),false);return}
   if(el('finder').value){e.preventDefault();el('finder').value='';renderTree(true);return}
   if(document.body.classList.contains('drawer-on')){drawer(false);$('[data-do="drawer"]')?.focus();return}
  }
  if(e.target.id==='finder'&&k==='Enter'){const a=$('.hit-command,.hits a');if(a){e.preventDefault();a.click()}return}
  if(e.target.matches('textarea,input,select,[contenteditable]'))return;
  if(k==='/'||((e.metaKey||e.ctrlKey)&&k.toLowerCase()==='k')){e.preventDefault();focusSearch();return}
  if(e.metaKey||e.ctrlKey||e.altKey)return;
  if(k==='ArrowRight'||k==='ArrowLeft'){
   if(S.route==='home'&&S.scene===0&&S.stage==='after'&&!document.body.classList.contains('drawer-on')&&(e.target.closest('#gallery')||e.target===document.body||e.target===book)){
    e.preventDefault();goSlide(S.page+(k==='ArrowRight'?1:-1));
   }
  }
 });
 sheet.addEventListener('cancel',e=>{e.preventDefault();closePanel()});
 viewer.addEventListener('cancel',e=>{e.preventDefault();closeView()});
 mq.addEventListener('change',()=>drawer(false));
 window.addEventListener('hashchange',route);
 window.addEventListener('storage',e=>{
  if(!e.key?.startsWith(prefix))return;
  S.done=readSet('done');S.marks=readSet('marks');S.recent=readStore('last','');
  renderTree();progress();resume();bar();
  if(S.curr){$('.flags').innerHTML=flags(sub(S.curr));$('.endflag').innerHTML=mastered(sub(S.curr))}
  if(S.route==='home')$('.map-grid').innerHTML=mapCards();
 });
 if('scrollRestoration' in history)history.scrollRestoration='manual';
 initSide();route();

})();


