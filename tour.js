// 線性導覽：照系上的修課順序，從大一一路走完所有名詞。只要按「下一步」。
// 重點版只走核心觀念；完整版再加上每門課第一次出現的名詞，每步最多 3 個。
let touring=false,tourFig=false
let tour={mode:'full',full:0,key:0}
try{Object.assign(tour,JSON.parse(localStorage.getItem('atlas-tour')))}catch{}
const tourPlans={}
function tourPlan(mode){if(tourPlans[mode])return tourPlans[mode]
let plan=[{kind:'start'}],seen=new Set(),met=new Set(),byConcept=new Map([...concept.keys()].map(c=>[c,data.filter(t=>t[6]===c).map(t=>t[0])]))
for(let [c,l] of byConcept){let core=concept.get(c).core;byConcept.set(c,[...core,...l.filter(n=>!core.includes(n))])}
let chapters=grades.flatMap(g=>g.courses),all=new Set(chapters.flatMap(c=>[...c.sure,...c.est]))
chapters=[...chapters,{y:'補充',n:'延伸名詞',s:'',extra:true,sure:data.map(t=>t[0]).filter(n=>!all.has(n)),est:[],note:'這些名詞目前沒有對應到上面任何一門課，放在最後補齊。'}]
chapters.forEach((course,ci)=>{let mine=new Set([...course.sure,...course.est]),body=[],fresh=0,again=[]
for(let [c,l] of byConcept){let now=l.filter(n=>mine.has(n)&&!seen.has(n)),old=l.filter(n=>mine.has(n)&&seen.has(n)).length
now.forEach(n=>seen.add(n));fresh+=now.length
// 累積教到 3 個名詞才正式介紹這個觀念，避免只碰到一個名詞就跳太快
let ready=!met.has(c)&&(now.length||old)&&(l.filter(n=>seen.has(n)).length>=Math.min(3,l.length)||course.extra)
if(ready){met.add(c);body.push({kind:'concept',course,concept:c})}else if(met.has(c)&&old)again.push(c)
if(mode==='full'&&now.length){let lists=[],run=[],flush=()=>{let k=Math.ceil(run.length/3),at=0;for(let i=0;i<k;i++){let size=Math.ceil((run.length-at)/(k-i));lists.push(run.slice(at,at+size));at+=size}run=[]}
// 有自己的圖的名詞單獨一步，圖才放得下
for(let n of now)if(termSims[n]){flush();lists.push([n])}else run.push(n)
flush();lists.forEach((list,i)=>body.push({kind:'terms',course,concept:c,list,part:[i+1,lists.length]}))}}
if(mode==='key'&&course.extra&&!body.length)return
plan.push({kind:'course',course,fresh,again,news:body.filter(b=>b.kind==='concept').map(b=>b.concept)},...body)})
plan.push({kind:'end'})
let known=new Set(),concepts=new Set()
plan.forEach((p,i)=>{p.i=i;p.known=new Set(known);p.met=new Set(concepts);(p.list||[]).forEach(n=>known.add(n));if(p.kind==='concept')concepts.add(p.concept)})
return tourPlans[mode]=plan}
const tourPos=()=>Math.min(tour[tour.mode],tourPlan(tour.mode).length-1)
const stepName=p=>!p?'':p.kind==='start'?'目錄':p.kind==='end'?'完成':p.kind==='course'?p.course.n:p.kind==='concept'?p.concept:p.list.join('、')
function tourMode(m){let old=tourPlan(tour.mode)[tourPos()];tour.mode=m
// 換版本時停在同一門課、同一個觀念
let plan=tourPlan(m),i=plan.findIndex(p=>p.kind===old.kind&&p.course===old.course&&p.concept===old.concept)
if(i<0)i=plan.findIndex(p=>p.kind==='course'&&p.course===old.course)
let keepList=old.kind==='start';if(!keepList||!tour[m])tour[m]=Math.max(0,i);tourSave();tourTo(keepList?0:tour[m],true,keepList)}
function tourSave(){try{localStorage.setItem('atlas-tour',JSON.stringify(tour))}catch{}}
function tourTo(i,push=true,peek=false){let plan=tourPlan(tour.mode);i=Math.max(0,Math.min(plan.length-1,i));let p=plan[i]
touring=true;tour.show=i;if(!peek&&p.kind!=='start'){tour[tour.mode]=i;tourSave()}
course=p.course&&!p.course.extra?p.course:null;if(course)year=grades.findIndex(g=>g.courses.includes(course));shelf();drawer(false)
modal.close();res.hidden=true;route=-1
current=p.concept||root;path=p.concept?[group(p.concept)[0],p.concept]:[];open=false
markPage('read');try{history[push?'pushState':'replaceState']({page:'read',tour:i,mode:tour.mode},'','#導覽')}catch{}
draw();p.concept?follow():fit();tourPage()}
function tourStop(){if(!touring)return;touring=false;delete document.body.dataset.tour}
function tourNext(d){tourTo(tour.show+d)}
function tourBegin(){tourTo(tourPos())}
// 和前面學過的觀念怎麼接起來
function tourLinks(p){let l=links.filter(l=>l[1]===p.concept&&p.met.has(l[0])).map(l=>[l[0],l[3]]).concat(links.filter(l=>l[0]===p.concept&&p.met.has(l[1])).map(l=>[l[1],l[3]])).slice(0,4)
return l.length?'<h3>和前面學過的連起來</h3><section class="rel"><ul class="in">'+l.map(([c,t])=>chipText(c,t)).join('')+'</ul></section>':''}
function tourTerm(n,p){let [,en,d,e,f]=db.get(n),tie=neighbors(n).filter(z=>p.known.has(z)).map(z=>[z,why(z,n)]).find(([,t])=>t&&t!==e&&t!==d)
return '<article class="tterm"><h2>'+esc(n)+'</h2><small>'+esc(en)+'</small><p>'+math(d)+'</p>'+(f?'<div class="box formula">'+(goals[n]?ask(...goals[n].split('@')):'')+math(f)+'</div>':'')+'<p><b>怎麼理解　</b>'+math(e)+'</p>'+(tie?'<p class="tie"><b>接上「'+esc(tie[0])+'」　</b>'+math(tie[1])+'</p>':'')+(termSims[n]?'':faqBox(n))+'</article>'}
function tourIndex(plan){let at=tourPos(),rows=plan.filter(p=>p.kind==='course'),last=''
return rows.map((p,j)=>{let end=(rows[j+1]?.i??plan.length-1)-1,state=at>end?'done':at>=p.i?'here':'',head=p.course.y!==last?'<h3>'+p.course.y+'</h3>':'';last=p.course.y
return head+'<button class="lesson '+state+'" onclick="tourTo('+p.i+')"><i>'+(state==='done'?'✓':state==='here'?'▶':'')+'</i><span>'+esc(p.course.n)+'<small>'+(p.course.s?p.course.s+'・':'')+(end-p.i+1)+' 步'+(state==='here'?'・你在這裡':'')+'</small></span></button>'}).join('')}
function tourPage(){let plan=tourPlan(tour.mode),i=tour.show,p=plan[i],total=plan.length-2,h='',c=p.course,next=plan[i+1]
document.body.dataset.tour=1
if(p.kind==='start'){let at=tourPos(),n=[tourPlan('key').length-2,tourPlan('full').length-2]
h='<div class="badge">導覽</div><h1>從大一開始，一步一步學</h1><p>照系上的修課順序走，前面學過的不會重複。你只要按「下一步」，進度會記在這台裝置。</p><div class="tmode" role="group" aria-label="導覽版本"><button aria-pressed="'+(tour.mode==='key')+'" onclick="tourMode(\'key\')"><b>重點版</b><small>只看 '+cats.length+' 個核心觀念，共 '+n[0]+' 步</small></button><button aria-pressed="'+(tour.mode==='full')+'" onclick="tourMode(\'full\')"><b>完整版</b><small>走完全部 '+terms.length+' 個名詞，共 '+n[1]+' 步</small></button></div><button class="primary" onclick="tourTo('+Math.max(1,at)+')">'+(at>1?'繼續：第 '+at+' 步':'開始導覽')+'</button>'+(at>1?'<button class="secondary" onclick="tourTo(1)">從頭開始</button>':'')+tourIndex(plan)}
else if(p.kind==='end')h='<div class="badge">導覽完成</div><h1>你走完全部課程了</h1><p>'+(tour.mode==='full'?'從大一到大四，'+terms.length+' 個名詞都看過一遍了。':cats.length+' 個核心觀念都看過一遍了。想補齊每個名詞，可以改走完整版。')+'</p><h3>接下來可以做什麼</h3>'+apps.slice(0,4).map(([a,b])=>item(a,b)).join('')+'<button class="secondary" onclick="tourTo(0)">回到目錄</button>'
else if(p.kind==='course')h='<div class="badge">'+c.y+(c.s?' · '+c.s:'')+'</div><h1>'+esc(c.n)+'</h1><p class="idea">'+(p.news.length?'這門課會帶你認識 '+p.news.length+' 個新觀念':p.fresh?'這門課沒有全新的觀念，是把學過的往下加深':'這門課用到的名詞前面都學過了，可以當複習')+(tour.mode==='full'&&p.fresh?'，共 '+p.fresh+' 個新名詞。':'。')+'</p>'+(p.news.length?'<h3>新觀念</h3><ol class="tnews">'+p.news.map(k=>'<li><b>'+k+'</b><p>'+math(concept.get(k).idea)+'</p></li>').join('')+'</ol>':'')+(p.again.length?'<h3>會再用到你學過的</h3><p>'+p.again.map(chip).join('')+'</p>':'')+'<div class="box">'+esc(c.note)+'</div>'
else if(p.kind==='concept'){let v=concept.get(p.concept)
h='<div class="badge">新觀念 · '+esc(c.n)+'</div><h1>'+p.concept+'</h1><p class="idea">'+math(v.idea)+'</p>'+tourLinks(p)+simBox(p.concept)+'<div class="box eg"><strong>舉例</strong><br>'+math(v.eg)+'</div>'+(tour.mode==='key'?'<h3>一段話串起來</h3><p>'+stories[p.concept].replace(/\{(.+?)\}/g,(_,k)=>'<button class="inline" '+action(k)+'>'+k+'</button>')+'</p>':'')+sourceBox(p.concept)}
else h='<div class="badge">'+p.concept+(p.part[1]>1?'　'+p.part[0]+'／'+p.part[1]:'')+' · '+esc(c.n)+'</div>'+(p.met.has(p.concept)?'':'<p class="muted">'+math(concept.get(p.concept).idea)+'（之後的課會完整介紹）</p>')+p.list.map(n=>tourTerm(n,p)).join('')+(termSims[p.list[0]]?'<h3>動手調調看</h3>'+simBox(p.list[0])+faqBox(p.list[0]):'<details class="tfig"'+(tourFig?' open':'')+' ontoggle="tourFig=this.open"><summary>看圖：'+p.concept+'</summary>'+simBox(p.concept)+'</details>')
let inside=p.kind!=='start'&&p.kind!=='end'
panel.innerHTML=scaler('panel')+(inside?'<div class="tprog"><span>第 '+i+' 步，共 '+total+' 步</span><div><i style="width:'+(i/total*100).toFixed(1)+'%"></i></div></div>':'')+'<div class="tbody">'+h+'</div>'+(p.kind==='start'?'':'<div class="tbar"><button onclick="tourNext(-1)">‹ 上一步</button><button onclick="tourTo(0,true,true)">目錄</button>'+(next?'<button class="go" onclick="tourNext(1)"><b>下一步 ›</b><small>'+esc(stepName(next))+'</small></button>':'')+'</div>')
panel.scrollTop=0;if($('simfig'))runSim()}
// 導覽途中點開其他卡片時，留一條回去的路
const tourBack=()=>tourPos()>0?'<button class="tback" onclick="tourBegin()">▶ 回到導覽：第 '+tourPos()+' 步</button>':''
