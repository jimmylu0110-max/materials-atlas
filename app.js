const $=id=>document.getElementById(id),panel=$('panel'),scene=$('scene'),view=$('viewport'),q=$('query'),res=$('results'),modal=$('modal')
const paths={
menu:'M4 5H20M4 12H20M4 19H20',
search:'M17 17l5 5 M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0',
save:'M5 21V4Q5 2 7 2H17Q19 2 19 4V21L12 16Z',
fx:'M3 20Q7 22 8 13L10 5Q11 1 15 3M4 9H14M14 13L21 20M21 13L14 20',
fit:'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15M8 12H16M12 8V16',
list:'M3 5H4M3 12H4M3 19H4M8 5H21M8 12H21M8 19H21',
grid:'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z',
cube:'M12 2L22 7.5V17L12 22L2 17V7.5ZM2 7.5L12 13L22 7.5M12 13V22M7 5L17 10',
flame:'M12 2C15 9 22 10 20 17C17 25 4 23 4 15Q4 11 8 7L9 12Q13 9 12 2ZM11 21Q8 18 13 14Q17 19 14 21',
gear:'M3 19L9 13Q7 4 16 4L13 8L16 11L21 7Q22 16 13 16L7 22Z',
bolt:'M14 2L4 14H11L10 22L20 9H13Z',
layers:'M2 7L12 2L22 7L12 12ZM2 12L12 17L22 12M2 17L12 22L22 17',
scope:'M10 3L15 5L11 14L6 12ZM7 15L9 16M15 9C24 13 18 22 12 21M3 21H21M3 17H13',
map:'M3 3H9V9H3ZM15 15H21V21H15ZM3 15H9V21H3ZM15 3H21V9H15ZM9 6H15M6 9V15M18 9V15M9 18H15',
book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21'}
function icon(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'}
document.querySelectorAll('[data-i]').forEach(i=>i.innerHTML=icon(i.dataset.i))
const cats=groups.flatMap(g=>g.slice(3)),root='材料科學',db=new Map(data.map(t=>[t[0],t])),terms=[...db.keys()],formulas=terms.filter(n=>db.get(n)[4])
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
// a/b 一律畫成上下分數，^(…) 畫成上標
// 每條公式上方先寫要求什麼，再寫公式名稱
const ask=(goal,name)=>'<div class="ask"><span>求</span><b>'+math(goal)+'</b>'+(name?'<em>'+esc(name)+'</em>':'')+'</div>'
function math(src){
const s=String(src),OPEN={'(':')','[':']'},STOP=/[\s，。、；：:,=+−×<>≈≤≥∝·|（）⇌-]/;let i=0
const join=p=>p.map(a=>a.h).join(''),bare=p=>p.length===1&&p[0].inner!==undefined?p[0].inner:join(p)
const frac=(a,b)=>'<span class="frac"><span>'+bare(a)+'</span><span class="sr">除以</span><span>'+bare(b)+'</span></span>'
function atom(){let c=s[i]
if(c==='^'&&s[i+1]==='('){i+=2;let h=seq(')');i++;return {h:'<sup>'+h+'</sup>'}}
if(c==='_'&&s[i+1]==='('){i+=2;let h=seq(')');i++;return {h:'<sub>'+h+'</sub>'}}
if(c==='‹'){let k=s[i+1];i+=3;let h=seq('›');i++;return {h:'<var class="v'+k+'">'+h+'</var>'}}
if(OPEN[c]){i++;let e=OPEN[c],inner=seq(e);i++;return {h:c+inner+e,inner}}
i++;return {h:esc(c)}}
function product(){let p=[];while(i<s.length&&!STOP.test(s[i])&&!')]/›'.includes(s[i]))p.push(atom());return p}
function seq(end){let out='',p=[]
while(i<s.length&&s[i]!==end){let c=s[i]
if(c==='/'&&p.length){i++;let q=product();p=q.length?[{h:frac(p,q)}]:[...p,{h:'/'}]}
else if(STOP.test(c)||c===')'||c===']'){out+=join(p)+esc(c);p=[];i++}
else p.push(atom())}
return out+join(p)}
return seq(null)}
const group=n=>groups.find(g=>g.includes(db.get(n)?.[6]||n)),color=n=>group(n)?.[2]||'#3465e5',id=n=>[root,...groups.map(g=>g[0]),...cats,...terms,...app.keys()].indexOf(n)
const atlasNodeNames=[root,...groups.map(g=>g[0]),...cats,...terms,...app.keys()]
const action=n=>'onclick="go(atlasNodeNames['+id(n)+'])"'
function item(n,sub='',num=''){return '<button class="item" '+action(n)+'>'+(num?'<i>'+num+'</i>':'<i class="dot" style="--c:'+color(n)+'"></i>')+'<span>'+esc(n)+'<small>'+math(sub)+'</small></span><em>›</em></button>'}
function chip(n){return '<button class="chip" '+action(n)+'>'+esc(n)+'</button>'}
function lattice(){
let out='<svg class="visual" viewBox="0 0 360 204" role="img" aria-label="立方晶格示意圖"><defs><radialGradient id="ball" cx=".29" cy=".21" r=".8"><stop stop-color="#d9f5ff"/><stop offset=".28" stop-color="#639dff"/><stop offset=".76" stop-color="#225fe4"/><stop offset="1" stop-color="#143dba"/></radialGradient><pattern id="net" width="64" height="32" patternUnits="userSpaceOnUse"><path d="M0 0L64 32M0 32L64 0" stroke="#d6e5ff"/></pattern><radialGradient id="shade"><stop stop-color="#82abf9" stop-opacity=".54"/><stop offset="1" stop-color="#a9c4fc" stop-opacity="0"/></radialGradient></defs><rect width="360" height="204" fill="url(#net)"/><ellipse cx="180" cy="166" rx="122" ry="34" fill="url(#shade)"/>'
let p=(x,y,z)=>[180+49*x-27*y,99+12*x+23*y-44*z],dots=[]
for(let z=-1;z<=1;z++)for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++){
let [a,b]=p(x,y,z)
for(let [i,j,k] of [[x+1,y,z],[x,y+1,z],[x,y,z+1]])if(Math.max(i,j,k)<=1)out+='<path d="M'+a+' '+b+'L'+p(i,j,k)+'" stroke="#739eea" stroke-width="2.5"/>'
dots.push([x+y+z,a,b])}
return out+dots.sort((a,b)=>a[0]-b[0]).map(([d,x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="'+(9+d*.4)+'" fill="url(#ball)"/>').join('')+'</svg>'}
let current=root,path=[],open=false,course=null,nodes=[],scale=1,x=0,y=0,drag,block=false
let saved=[],done=[]
try{[saved,done]=JSON.parse(localStorage.getItem('atlas1'))||[[],[]]}catch{}
function save(){try{localStorage.setItem('atlas1',JSON.stringify([saved,done]))}catch{}}
function toggle(list){let j=list.indexOf(current);if(j<0)list.push(current);else list.splice(j,1);save();detail()}
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches
function transform(glide){scene.style.transition=glide&&!calm?'transform .38s cubic-bezier(.3,.7,.3,1)':'none';scene.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')';$('percent').textContent=Math.round(scale*100)+'%'}
const box=list=>[Math.min(...list.map(n=>n.l)),Math.max(...list.map(n=>n.l+n.w)),Math.min(...list.map(n=>n.y-n.h/2)),Math.max(...list.map(n=>n.y+n.h/2))]
const phone=matchMedia('(max-width:680px),(max-width:960px) and (max-height:500px)')
const edge={top:58,bottom:74,side:14}
function followLinks(){let me=focus(),near=new Set([me]);if(!me)return fit()
if(app.has(me))app.get(me)[2].forEach(s=>near.add(s[0]));else{links.forEach(l=>{if(l[0]===me)near.add(l[1]);if(l[1]===me)near.add(l[0])});apps.forEach(a=>{if(a[2].some(s=>s[0]===me))near.add(a[0])})}
let W=view.clientWidth-2*edge.side,H=view.clientHeight-edge.top-edge.bottom,[l,r,t,b]=box(nodes.filter(n=>near.has(n.name))),m=nodes.find(n=>n.name===me),low=phone.matches?.62:.45
b+=22
// 相關的格子都看得到就不要動；整張圖放得下就顯示整張
let cxv=view.clientWidth/2+x,cyv=view.clientHeight/2+y,A=box(nodes),whole=Math.min(W/(A[1]-A[0]),H/(A[3]-nodes.top))
if(seenWidth&&scale>=.5&&l*scale+cxv>4&&r*scale+cxv<view.clientWidth-4&&t*scale+cyv>edge.top-8&&b*scale+cyv<view.clientHeight-10)return transform(true)
if(!phone.matches&&whole>=.55)return fit()
scale=Math.max(low,Math.min(1.1,W/(r-l),H/(b-t)));let cx=(l+r)/2,cy=(t+b)/2
if((r-l)*scale>W)cx=Math.min(r-W/2/scale,Math.max(l+W/2/scale,m.l+m.w/2));if((b-t)*scale>H)cy=Math.min(b-H/2/scale,Math.max(t+H/2/scale,m.y))
x=-cx*scale;y=(edge.top-edge.bottom)/2-cy*scale;transform(true)}
function fit(glide=true){let [l,r,t,b]=box(nodes)
if(mode==='link'){t=nodes.top;if(phone.matches){scale=.72;x=-view.clientWidth/2+14-l*scale;y=-view.clientHeight/2+edge.top+(course?42:0)-t*scale;return transform(glide)}}
let w=view.clientWidth-2*edge.side,h=view.clientHeight-edge.top-edge.bottom
scale=Math.max(.3,Math.min(1.15,w/(r-l),h/(b-t)));x=-(l+r)/2*scale;y=(edge.top-edge.bottom)/2-(t+b)/2*scale;transform(glide)}
// 只移動到剛好看得到新長出來的那一欄，其他節點都留在原位
function follow(){if(mode==='link')return followLinks()
let me=nodes.find(n=>n.key===path.join('>')),kids=nodes.filter(n=>n.parent===me);if(!me)return fit()
let W=view.clientWidth,H=view.clientHeight,[l,r,t,b]=box([me,...kids]),w=W-2*edge.side,h=H-edge.top-edge.bottom
scale=Math.max(Math.min(scale,w/(r-l),1.25),Math.min(.85,w/(r-l)))
let slide=(v,lo,hi,a,z)=>{if(hi*scale+v>z)v=z-hi*scale;if(lo*scale+v<a)v=a-lo*scale;return v}
x=slide(x,l,r,edge.side-W/2,W/2-edge.side)
if((b-t)*scale>h)y=(edge.top-edge.bottom)/2-me.y*scale;else y=slide(y,t,b,edge.top-H/2,H/2-edge.bottom)
transform(true)}
function zoom(d,cx=0,cy=0){let old=scale;scale=Math.min(2.5,Math.max(.3,scale+d));x=cx-(cx-x)*scale/old;y=cy-(cy-y)*scale/old;transform()}
const at=e=>{let r=view.getBoundingClientRect();return [e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2]}
// 滾輪以游標為中心縮放，平移用拖曳
view.addEventListener('wheel',e=>{e.preventDefault();let d=e.deltaY*(e.deltaMode===1?33:e.deltaMode===2?400:1);if(!d)return;d=Math.max(-120,Math.min(120,d));zoom(scale*(Math.exp(-d*(e.ctrlKey?.008:.0014))-1),...at(e))},{passive:false})
const touch=new Map();let pinch=0
const spread=()=>{let [a,b]=[...touch.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])}
view.onpointerdown=e=>{touch.set(e.pointerId,at(e));if(touch.size===2){pinch=spread();block=true;drag=null}else{drag=[e.clientX-x,e.clientY-y,e.clientX,e.clientY];block=false}}
view.onpointermove=e=>{if(!touch.has(e.pointerId))return;touch.set(e.pointerId,at(e))
if(touch.size===2){let d=spread(),[a,b]=[...touch.values()];zoom(scale*(d/pinch-1),(a[0]+b[0])/2,(a[1]+b[1])/2);pinch=d;return}
if(!drag)return;if(Math.hypot(e.clientX-drag[2],e.clientY-drag[3])>6&&!block){block=true;view.setPointerCapture(e.pointerId)}if(block){x=e.clientX-drag[0];y=e.clientY-drag[1];transform()}}
window.addEventListener('pointerup',e=>{touch.delete(e.pointerId);drag=null});window.addEventListener('pointercancel',e=>{touch.delete(e.pointerId);drag=null})
view.addEventListener('click',e=>{if(block&&e.detail){e.stopPropagation();block=false}},true)
const within=c=>terms.filter(n=>db.get(n)[6]===c)
function neighbors(n){return [...new Set([...db.get(n)[5].split(','),...terms.filter(t=>db.get(t)[5].split(',').includes(n))])].filter(t=>db.has(t)&&t!==n)}
const bridges=[
['晶胞','面心立方','用立方晶胞來描述面心立方時，八個角各占八分之一，六個面心各占一半，合計四個晶格點。'],
['面心立方','柏格向量','面心立方的完全差排，常見柏格向量是沿面對角線的一半，長度為 a/√2。'],
['差排','柏格向量','繞差排走一圈，原本應該閉合的晶格路徑會有差距。柏格向量用來描述這個錯位。'],
['差排','滑移','差排沿滑移面移動時，原子只需逐排改變近鄰，就能留下永久變形。'],
['金屬鍵','差排','金屬鍵的方向限制較少，使差排滑移時較容易重新建立鍵結。'],
['楊氏模數','虎克定律','在線彈性區，楊氏模數就是應力對應變的斜率。'],
['差排','晶界','相鄰晶粒的滑移方向可能不一致，因此晶界常阻擋差排運動。'],
['空孔','擴散','置換型原子常靠跳入鄰近空孔來完成擴散。'],
['內建電位','內建電場','電場沿接面積分再取負號，就是兩端的電位差。'],
['PN接面','內建電位','兩側多數載子互相擴散，留下固定離子。形成的電場使兩側出現電位差。'],
['空乏區','逆向偏壓','逆偏增加接面位障，空乏區向兩側延伸，摻雜較低的一側擴展較多。'],
['差排','加工硬化','塑性變形使差排增殖，差排互相阻擋，材料就更難繼續變形。'],
['加工硬化','降伏強度','經過冷加工再沿相同方向拉伸，通常需要更大的應力才會再次降伏。'],
['晶界','霍爾佩奇關係','一般晶粒尺度下，晶粒越小，阻礙差排的晶界越密集。'],
['晶面間距','布拉格定律','固定波長和階數時，晶面間距縮小，符合繞射的角度就會增大。'],
['晶格常數','晶面間距','立方晶體固定米勒指數時，晶面間距正比於晶格常數。'],
['共析反應','波來鐵','共析鋼緩冷時，沃斯田鐵分解成兩種交替排列的固相，形成波來鐵。'],
['吉布斯自由能','相圖','定溫定壓下找出總自由能最低的相組合，就能判斷相圖上的穩定區。'],
['擴散','淬火','淬火大幅縮短原子能快速移動的時間，壓制需要長程擴散的相變。'],
['麻田散鐵','硬度','被困住的碳造成晶格扭曲，使差排較難移動，淬硬鋼因而難以壓入。'],
['內建電位','順向偏壓','外加順偏會降低接面的有效位障，多數載子較容易越過接面。'],
['摻雜','費米能階','在熱平衡且溫度相同時，增加施體通常讓費米能階靠近導帶。'],
['非晶質','玻璃轉移溫度','玻璃轉移反映非晶部分運動能力的改變，完全非晶的材料也能有玻璃轉移。'],
['玻璃轉移溫度','熔點','前者看非晶區鏈段的運動，後者看晶區的有序排列是否消失。'],
['熔點','差示掃描量熱法','熔化吸收潛熱，會在 DSC 曲線上留下吸熱峰。'],
['晶體','能帶','大量原子週期排列時，原本分立的原子能階可形成密集的能帶。'],
['差排','降伏強度','金屬開始產生明顯塑性變形與差排滑移有關。差排越難移動，通常需要越高的降伏應力。'],
['晶粒','燒結','燒結過程可能同時發生緻密化與晶粒長大，兩者會影響機械性質。'],
['聲子','比熱容','原子振動能儲存熱能，晶格振動對固體比熱有重要貢獻。'],
['位能井','熱膨脹係數','位能曲線左右不對稱，升溫後原子平均間距變大，才會產生熱膨脹。'],
['位能井','楊氏模數','位能井底部曲率越大，把原子拉開越費力，楊氏模數通常越高。'],
['熱膨脹係數','熱應力','膨脹被限制住時，原本該有的變形就轉成應力。'],
['熱應力','熱衝擊','急冷急熱使表面與內部溫差變大，熱應力可能超過脆性材料的強度。'],
['孔隙率','熱傳導係數','孔隙中的空氣導熱很差，孔隙越多，保溫效果通常越好。'],
['電導率','維德曼夫蘭茲定律','金屬的電與熱主要都由自由電子傳遞，所以兩種傳導能力會一起變化。'],
['磁矩','鐵磁性','相鄰磁矩自發平行排列，加總後形成很強的磁性。'],
['磁域','磁滯曲線','磁場增加時磁域壁移動、磁矩轉向，過程不可逆，因此形成迴圈。'],
['磁域壁','矯頑力','缺陷釘住磁域壁，需要更大的反向磁場才能退磁。'],
['磁域壁','晶界','晶界會阻礙磁域壁移動，所以軟磁材料常希望晶粒較大。'],
['磁滯曲線','硬磁材料','硬磁材料的磁滯曲線寬大，殘磁與矯頑力都高。'],
['磁滯曲線','軟磁材料','軟磁材料的磁滯曲線細窄，每次循環的能量損失小。'],
['鐵磁性','鐵電性','兩者都有自發排列與遲滯現象，一個是磁矩，一個是電極化。'],
['能隙','光吸收','光子能量要達到能隙，才能把價帶電子激發到導帶。'],
['能隙','透明性','能隙大於可見光光子能量時，不會發生能隙吸收，材料才有機會透明。'],
['孔隙率','透明性','孔隙與母材的折射率差很多，使光不斷散射，材料變得不透明。'],
['直接能隙','電子躍遷','直接能隙材料的帶邊躍遷不需要聲子協助，發光效率通常較高。'],
['布拉格定律','結構色','週期結構讓特定波長的光同相加強，概念和 X 光繞射相同。'],
['光子','發光二極體','電子電洞復合放出光子，光子能量大約等於材料能隙。'],
['光吸收','太陽能電池','吸收光子後產生電子電洞對，是太陽能電池發電的第一步。']]
for(let [a,b] of bridges)if(db.has(a)&&db.has(b))db.get(a)[5]+=','+b
function why(a,b){let pair=bridges.find(([x,y])=>x===a&&y===b||x===b&&y===a);if(pair)return pair[2]
for(let [x,y] of [[a,b],[b,a]])for(let i of [3,2])if(y.length>1&&db.get(x)[i].includes(y))return db.get(x)[i]
return ''}
function connect(){
openBox('找出觀念之間的關係','<p>選兩個名詞，沿著相關概念找到最短路徑。連線表示知識關聯，不一定有因果關係。</p><div class="row">'+[current===root?'差排':db.has(current)?current:'差排','降伏強度'].map((v,i)=>'<input aria-label="'+(i?'終點':'起點')+'" list="names" id="point'+i+'" value="'+v+'">').join(' → ')+'</div><datalist id="names">'+terms.map(n=>'<option value="'+n+'">').join('')+'</datalist><button class="primary" onclick="trace()">找關聯</button><div id="trail"></div>')
trace()}
function trace(){
let [a,b]=[0,1].map(i=>{let v=$('point'+i).value.trim();return db.has(v)?v:v&&find(v)[0]}),out=$('trail')
if(!a||!b){out.innerHTML='<p>請在兩邊都選擇已收錄的名詞。</p>';return}
let seen=new Set([a]),queue=[[a]]
for(let path of queue){let n=path.at(-1);if(n===b){out.innerHTML='<h3>'+path.length+' 個觀念</h3>'+path.map((v,j)=>chip(v)+(j<path.length-1?'<p>↓　'+math(why(v,path[j+1])||db.get(v)[2])+'</p>':'<p>'+math(db.get(v)[2])+'</p>')).join('');return}
for(let z of neighbors(n))if(!seen.has(z)){seen.add(z);queue.push([...path,z])}}
out.innerHTML='<p>目前還沒有連結這兩個詞的路徑。</p>'}

// 課程標示
const allCourses=grades.flatMap(g=>g.courses)
const mark=n=>!course?'':course.sure.includes(n)?'lit':course.est.includes(n)?'est':'dim'
const taught=list=>list.filter(n=>mark(n)==='lit'||mark(n)==='est').length
const isField=n=>groups.some(g=>g[0]===n)
const termsOf=n=>db.has(n)?[n]:cats.includes(n)?within(n):isField(n)?group(n).slice(3).flatMap(within):terms
function state(n){if(!course||n===root||isMore(n))return '';if(db.has(n))return mark(n);let l=termsOf(n);return l.some(t=>mark(t)==='lit')?'lit':l.some(t=>mark(t)==='est')?'est':'dim'}
const extra=n=>within(n).filter(t=>!concept.get(n).core.includes(t))
const unfolded=new Set(),isMore=n=>n.startsWith('＋')
function branch(n,trail){if(n===root)return groups.map(g=>g[0]);if(isField(n))return group(n).slice(3);if(isMore(n))return []
let topic=cats.includes(n),rest=topic?extra(n):[],list=topic?[...concept.get(n).core,...(unfolded.has(n)?rest:[])]:neighbors(n).filter(t=>!trail.includes(t))
if(course&&topic&&!unfolded.has(n))list=[...list,...rest.filter(t=>course.sure.includes(t))]
let left=topic?rest.filter(t=>!list.includes(t)).length:0
return left?[...list,'＋ 其他 '+left+' 個']:list}
const pen=document.createElement('canvas').getContext('2d')
function place(name,trail,parent,side,near,Y){
let depth=trail.length,kind=!depth?'root':isMore(name)?'more':isField(name)?'group':cats.includes(name)?'topic':'term',fs={root:20,group:17,topic:16,term:15.5,more:14.5}[kind]
pen.font='700 '+fs+'px "Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif'
let num=course&&(kind==='group'||kind==='topic')?taught(termsOf(name)):0
let w=Math.ceil(pen.measureText(name).width)+{root:44,group:60,topic:44,term:42,more:30}[kind]+(num?22+String(num).length*8:0),h={root:64,group:50,topic:38,term:40,more:36}[kind]
let node={name,trail,c:kind==='more'?parent.c:color(name),key:trail.join('>'),parent,side,kind,num,w,h,y:Y,l:side<0?near-w:side>0?near:-w/2};nodes.push(node);return node}
const tip=(n,side)=>side<0?n.l:n.l+n.w
function sprout(from,side){let list=branch(from.name,from.trail),step=from.kind==='root'?66:from.kind==='group'?58:48,rim=side*Math.max(...nodes.filter(n=>n.trail.length===from.trail.length&&(n.side===side||!n.side)).map(n=>side*tip(n,side)))
return list.map((v,i)=>{let n=place(v,[...from.trail,v],from,side,rim+side*54,from.y+(i-(list.length-1)/2)*step);n.rim=rim;return n})}
let mode='link'
const focus=()=>app.has(current)||cats.includes(current)?current:db.has(current)?db.get(current)[6]:null
function setMode(m){mode=m;nodes=[];draw();m==='link'?(focus()?follow():fit()):path.length?follow():fit()}
function crumbs(){$('crumb').innerHTML='<button class="tstart" onclick="tourPos()?tourBegin():tourTo(0)">▶ 導覽</button><div class="seg" role="group" aria-label="地圖種類"><button aria-pressed="'+(mode==='link')+'" onclick="setMode(\'link\')">關聯圖</button><button aria-pressed="'+(mode==='tree')+'" onclick="setMode(\'tree\')">分類圖</button></div>'+(path.length||app.has(current)?'<button onclick="home()">'+(mode==='link'?'看全部':'收合全部')+'</button>':'')+(course?'<span class="flag">正在標示：<b>'+esc(course.n)+'</b><button aria-label="取消課程標示" onclick="pick(-1)">×</button></span>':'')}
// 關聯圖：道理 → 製程 → 結構 → 性質 → 應用，節點固定，點選後只改變連線與說明
function drawLinks(){
let me=focus(),cols=[...columns.map(c=>c[2]),apps.map(a=>a[0])],rows=Math.max(...cols.map(c=>c.length)),step=66,x0=0;nodes=[]
let heads=''
cols.forEach((list,i)=>{pen.font='700 15.5px "Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif'
let made=list.map((n,j)=>{let isApp=i===4,num=course&&!isApp?taught(termsOf(n)):0,w=Math.ceil(pen.measureText(n).width)+32+(num?22+String(num).length*8:0),v={name:n,trail:[n],key:n,parent:null,side:1,kind:isApp?'app':'topic',c:isApp?'#7a4700':color(n),num,w,h:38,y:(j-(list.length-1)/2)*step,l:x0,col:i};nodes.push(v);return v}),W=Math.max(...made.map(v=>v.w),112)
made.forEach(v=>v.w=W)
let t=i<4?columns[i]:['應用','用在什麼地方']
heads+='<div class="colhead" style="left:'+x0+'px;width:'+W+'px;top:'+(-(rows-1)/2*step-92)+'px"><b>'+t[0]+'</b><span>'+t[1]+'</span></div>'+(i<4?'<div class="colarrow" style="left:'+(x0+W+15)+'px;top:'+(-(rows-1)/2*step-88)+'px">→</div>':'')
x0+=W+58})
nodes.top=-(rows-1)/2*step-96
let at=new Map(nodes.map(n=>[n.name,n])),cap=new Map(),hot=[],cold=links.map(l=>[l[0],l[1]])
apps.forEach(a=>cold.push([a[2].at(-1)[0],a[0]]))
if(app.has(me)){let s=app.get(me)[2].map(v=>v[0]);s.forEach((n,i)=>{cap.set(n,'第 '+(i+1)+' 步');hot.push([n,s[i+1]||me])})}
else if(me){links.forEach(l=>{if(l[1]===me){cap.set(l[0],l[2]);hot.push([l[0],me])}if(l[0]===me){cap.set(l[1],l[2]);hot.push([me,l[1]])}});apps.forEach(a=>{if(a[2].some(s=>s[0]===me)){cap.set(a[0],'用到它');hot.push([me,a[0]])}})}
let curve=([a,b])=>{a=at.get(a);b=at.get(b);let ar=a.l+a.w,br=b.l+b.w
if(a.col<b.col){let m=Math.max(29,(b.l-ar)/2);return 'M'+ar+' '+a.y+'C'+(ar+m)+' '+a.y+' '+(b.l-m-6)+' '+b.y+' '+(b.l-6)+' '+b.y}
if(a.col===b.col){let k=26+Math.min(44,Math.abs(a.y-b.y)*.14);return 'M'+ar+' '+(a.y+6)+'C'+(ar+k)+' '+a.y+' '+(br+k)+' '+b.y+' '+(br+6)+' '+(b.y-4)}
let m=(a.l-br)/2;return 'M'+a.l+' '+a.y+'C'+(a.l-m)+' '+a.y+' '+(br+m)+' '+b.y+' '+(br+6)+' '+b.y}
let c=me?at.get(me).c:'#2350c0',tc='color-mix(in srgb,'+c+' var(--deep),white)'
scene.innerHTML='<svg class="wires" width="1" height="1" fill="none"><defs><marker id="tipHot" markerWidth="9" markerHeight="9" refX="6" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0L8 4L0 8Z" style="fill:'+tc+'"/></marker></defs>'+cold.map(e=>'<path d="'+curve(e)+'" style="stroke:var('+(me?'--faint':'--wire')+')" stroke-width="1.5"/>').join('')+hot.map(e=>'<path class="hot" d="'+curve(e)+'" style="stroke:'+tc+'" stroke-width="3.2" marker-end="url(#tipHot)"/>').join('')+'</svg>'+heads+nodes.map((n,i)=>{let on=!me||n.name===me||cap.has(n.name)
return '<button class="node '+n.kind+' '+(n.kind==='app'?'':state(n.name))+(n.name===me?' now':'')+(on?'':' off')+'" data-k="'+i+'" style="--c:'+n.c+';left:'+n.l+'px;top:'+(n.y-n.h/2)+'px;width:'+n.w+'px;height:'+n.h+'px" onclick="tap('+i+')"><span>'+esc(n.name)+'</span>'+(n.num?'<b>'+n.num+'</b>':'')+'</button>'+(cap.has(n.name)?'<div class="cap" style="left:'+n.l+'px;width:'+(n.w+44)+'px;top:'+(n.y+n.h/2+1)+'px;color:'+tc+'">'+cap.get(n.name)+'</div>':'')}).join('')
crumbs()}
function draw(){
if(mode==='link')return drawLinks()
let small=view.clientWidth<680,shown=new Set(nodes.map(n=>n.key));nodes=[]
let hub=place(root,[],null,0,0,0)
if(small)sprout(hub,1)
else{
// 寬螢幕：領域和主題固定攤開在左右兩側
let sides=[groups.slice(0,3),groups.slice(3)],step=46,gap=30,tall=l=>l.reduce((a,g)=>a+(g.length-3)*step,0)+(l.length-1)*gap
sides.forEach((list,k)=>{let side=k?1:-1,top=-tall(list)/2,made=list.map(g=>{let size=(g.length-3)*step,n=place(g[0],[g[0]],hub,side,tip(hub,side)+side*50,top+size/2);n.top=top;top+=size+gap;return [n,g]})
let out=Math.max(...made.map(([n])=>n.w))
made.forEach(([n,g])=>g.slice(3).forEach((c,j)=>place(c,[g[0],c],n,side,tip(hub,side)+side*(50+out+44),n.top+(j+.5)*step)))})}
// 沿著點過的路徑，一層一層往外長
let from=small?1:2,tail=path.length>=from&&nodes.find(n=>n.key===path.slice(0,from).join('>'))
for(let d=from;tail&&d<=path.length;d++){
if(d===path.length&&!open)break
let kids=sprout(tail,tail.side);tail=kids.find(k=>k.name===path[d])}
let onPath=n=>n.trail.length&&n.trail.every((v,i)=>path[i]===v)
let wire=nodes.filter(n=>n.parent).map(n=>{let a=tip(n.parent,n.side),e=n.rim??a,b=n.side<0?n.l+n.w:n.l,m=(e+b)/2,hot=onPath(n)
return '<path d="M'+a+' '+n.parent.y+'H'+e+'C'+m+' '+n.parent.y+' '+m+' '+n.y+' '+b+' '+n.y+'" style="stroke:'+(state(n.name)==="dim"&&!hot?"var(--faint)":"color-mix(in srgb,"+n.c+" var(--deep),white)")+'" stroke-width="'+(hot?4:2.2)+'"/>'}).join('')
scene.innerHTML='<svg class="wires" width="1" height="1" fill="none">'+wire+'</svg>'+nodes.map((n,i)=>{let isOpen=n.kind==='root'||onPath(n)&&(n.trail.length<path.length||open)
return '<button class="node '+n.kind+' '+state(n.name)+(n.key&&n.key===path.join('>')?' now':'')+(shown.size&&!shown.has(n.key)?' new':'')+'" data-k="'+i+'" style="--c:'+n.c+';left:'+n.l+'px;top:'+(n.y-n.h/2)+'px;width:'+n.w+'px;height:'+n.h+'px" aria-expanded="'+isOpen+'" onclick="tap('+i+')">'+(n.kind==='group'?'<i>'+icon(group(n.name)[1])+'</i>':n.kind==='root'?'':n.kind==='more'?'':'<i class="dot"></i>')+'<span>'+esc(n.name)+'</span>'+(n.num?'<b>'+n.num+'</b>':'')+'</button>'}).join('')
crumbs()
}
// 手機：地圖和內容分成兩頁，用下方按鈕切換；在地圖點觀念或名詞會跳到內容
const page=()=>document.body.dataset.page||'map'
function markPage(p){document.body.dataset.page=p;for(let b of $('tabs').children)b.setAttribute('aria-current',b.dataset.to===(p==='read'&&touring?'tour':p)?'page':'false')}
function turnTo(p){markPage(p);try{history.replaceState({page:p,...(touring?{tour:tour.show,mode:tour.mode}:{})},'')}catch{}}
// 先把目前這一頁記成地圖，按返回鍵才會回到地圖
function openPage(run){turnTo('map');let was=location.hash;markPage('read');run();if(location.hash===was)try{history.pushState({page:'read'},'')}catch{}}
function tap(i){let n=nodes[i]
if(phone.matches){if(mode==='link')return openPage(()=>n.name===focus()?0:go(n.name))
if(n.kind==='topic'||n.kind==='term')return openPage(()=>{path=n.trail;open=true;show(n.name)})}
if(mode==='link'){if(n.name===focus())return home();go(n.name);scene.querySelector('[data-k="'+i+'"]')?.focus({preventScroll:true});return}
if(n.kind==='root')return home()
if(n.kind==='more'){unfolded.add(n.parent.name);path=n.parent.trail;open=true;return show(n.parent.name)}
if(n.key===path.join('>'))open=!open;else{path=n.trail;open=true}
show(n.name);scene.querySelector('[data-k="'+nodes.findIndex(v=>v.key===n.key)+'"]')?.focus({preventScroll:true})}
function show(n,push=true){current=n;remember(push);draw();follow();detail()}
function home(){tourStop();turnTo('map');path=[];open=false;unfolded.clear();current=root;route=-1;remember(true);draw();fit();course?courseCard():detail()}
function remember(push){try{if(push&&decodeURIComponent(location.hash.slice(1))!==current)history.pushState({page:page()},'','#'+encodeURIComponent(current))}catch{}}
let year=0
function shelf(){
$('courses').innerHTML='<div class="row"><h2>年級與課程</h2><button class="close" aria-label="收起課程清單" onclick="toggleShelf(false)">×</button></div><p class="hint">點課程，地圖會標出它教過的部分。後面的數字是圖譜裡屬於這門課的名詞數量。</p>'+scaler('courses')+''+grades.map((g,i)=>'<button class="grade" aria-expanded="'+(year===i)+'" onclick="year=year==='+i+'?-1:'+i+';shelf()">'+g.y+'<small>'+g.courses.length+' 門</small></button>'+(year===i?'<div class="list">'+['上、下學期','上學期','下學期'].map(s=>{let l=g.courses.filter(c=>c.s===s);return l.length?'<small>'+s+'</small>'+l.map(c=>'<button class="course" aria-pressed="'+(c===course)+'" onclick="pick('+allCourses.indexOf(c)+')">'+c.n+'<em>'+(c.sure.length+c.est.length)+' 個名詞</em></button>').join(''):''}).join('')+'</div>':'')).join('')
+'<div class="key"><p><i class="k lit"></i>講義有教</p><p><i class="k est"></i>依課程範圍推定</p><p><i class="k dim"></i>這門課沒教</p></div>'}
// 課程欄：寬螢幕是可收合的一欄，1100px 以下從左邊滑出。左上角的按鈕在任何寬度都能叫出
const slim=matchMedia('(max-width:1100px)')
const shelfOpen=()=>slim.matches?document.body.classList.contains('drawer'):!document.body.classList.contains('noshelf')
function syncShelf(){$('shelfBtn').setAttribute('aria-expanded',shelfOpen())}
function drawer(on){document.body.classList.toggle('drawer',on);syncShelf()}
function toggleShelf(on=!shelfOpen()){if(slim.matches)return drawer(on);document.body.classList.toggle('noshelf',!on);sizes.noshelf=!on;keep();syncShelf()}
slim.onchange=()=>drawer(false)
addEventListener('keydown',e=>{if(e.key==='Escape'&&slim.matches&&shelfOpen()){drawer(false);$('shelfBtn').focus()}})
function pick(i){tourStop();if(i>=0)turnTo('map');let c=allCourses[i];course=!c||c===course?null:c;drawer(false)
if(course)year=grades.findIndex(g=>g.courses.includes(course))
shelf()
if(course){path=[];open=false;current=root;draw();fit();courseCard()}else{draw();detail()}}
function courseCard(){
let c=course,by=cats.map(k=>[k,within(k).filter(n=>mark(n)==='lit'),within(k).filter(n=>mark(n)==='est')]).filter(v=>v[1].length+v[2].length)
panel.innerHTML='<div class="badge">'+c.y+' · '+c.s+'</div><h1>'+esc(c.n)+'</h1><p>圖譜裡有 '+(c.sure.length+c.est.length)+' 個名詞屬於這門課'+(c.est.length&&c.sure.length?'，其中 '+c.est.length+' 個是推定':'')+'。</p><div class="box">'+esc(c.note)+'</div>'+by.map(([k,a,b])=>'<h3><button '+action(k)+' style="color:'+color(k)+'">'+k+' ›</button></h3>'+a.map(chip).join('')+b.map(n=>chip(n).replace('class="chip"','class="chip est"')).join('')).join('')+'<button class="secondary" onclick="pick(-1)">取消標示</button>'
panel.scrollTop=0}
const chipText=(n,t)=>'<li><button class="chip" '+action(n)+'>'+n+'</button><span>'+math(t)+'</span></li>'
function relation(n){let a=links.filter(l=>l[1]===n),b=links.filter(l=>l[0]===n),u=apps.filter(p=>p[2].some(s=>s[0]===n))
return '<section class="rel">'+(a.length?'<h3>它從哪裡來</h3><ul class="in">'+a.map(l=>chipText(l[0],l[3])).join('')+'</ul>':'')+(b.length?'<h3>它影響什麼</h3><ul class="out">'+b.map(l=>chipText(l[1],l[3])).join('')+'</ul>':'')+(u.length?'<h3>用在哪裡</h3><ul class="use">'+u.map(p=>chipText(p[0],p[2].find(s=>s[0]===n)[1])).join('')+'</ul>':'')+'</section>'}
function appCard(n){let [,t,s]=app.get(n);return '<div class="badge">應用</div><h1>'+n+'</h1><p class="idea">'+t+'</p><h3>背後用到的觀念，照順序看</h3><ol class="chain">'+s.map(([c,w])=>'<li><button class="chip" '+action(c)+'>'+c+'</button><p>'+w+'</p></li>').join('')+'</ol>'}
// 私人版會另外載入 shots，公開版只有頁碼和摘要
function sourceBox(n){let l=lectures[n]||[],has=k=>typeof shots!=='undefined'&&shots.includes(k)
return '<h3>講義出處</h3>'+(l.length?l.map(([f,p,t,k])=>'<div class="src"><b>'+f+'　第 '+p+' 頁</b><p>'+math(t)+'</p>'+k.split(' ').filter(has).map(i=>'<button onclick="shot(\''+i+'\',\''+f+'\')"><img loading="lazy" src="shots/'+i+'.jpg" alt="'+f+' 頁面截圖"></button>').join('')+'</div>').join(''):'<p class="muted">目前找到的講義沒有這個主題，內容依一般材料科學教科書整理。</p>')}
function shot(i,f){openBox(f,'<img class="big" src="shots/'+i+'.jpg" alt="'+f+'">')}
function taughtIn(n){let l=allCourses.filter(c=>c.sure.includes(n)||c.est.includes(n));return l.length?'<h3>哪些課教過</h3>'+l.map(c=>'<button class="chip'+(c.sure.includes(n)?'':' est')+'" onclick="pick('+allCourses.indexOf(c)+')">'+c.y+' '+c.n+'</button>').join(''):''}
const routes=[
['為什麼金屬越敲越硬？','晶體 晶胞 面心立方 差排 滑移 塑性變形 加工硬化 降伏強度','敲打使差排增殖，差排彼此阻礙，繼續變形就需要更大的應力。'],
['怎麼從 XRD 看晶體？','晶格 晶面 米勒指數 晶面間距 布拉格定律 X光繞射 結構因子 謝樂公式','先用峰位推回晶面間距，再看哪些峰能出現。分析峰寬時也要考慮應變和儀器。'],
['鋼淬火為什麼變硬？','相 相圖 固溶體 沃斯田鐵 擴散 淬火 麻田散鐵 回火','快速冷卻限制碳擴散，形成過飽和且晶格扭曲的麻田散鐵。回火能調整硬度和韌性。'],
['二極體為什麼能整流？','能帶 能隙 費米能階 摻雜 PN接面 空乏區 內建電位 順向偏壓 逆向偏壓 二極體','順偏降低多數載子跨越接面的障礙，逆偏則提高障礙。崩潰前兩者電流差距很大。'],
['玻璃轉移跟熔化差在哪？','非晶質 高分子 結晶度 玻璃轉移溫度 熔點 差示掃描量熱法','玻璃轉移看非晶區鏈段能否協同運動，熔化看晶區有序排列何時消失。'],
['熱水為什麼會燙裂玻璃杯？','位能井 熱膨脹係數 熱傳導係數 熱應力 熱衝擊','玻璃導熱慢，內外壁膨脹不一致而產生應力。降低膨脹係數，就能提高耐熱衝擊能力。'],
['磁鐵為什麼能一直有磁性？','磁矩 鐵磁性 磁域 磁域壁 磁滯曲線 殘磁 矯頑力 硬磁材料','磁矩自發排列形成磁域，磁化後磁域壁被缺陷釘住，磁場移除仍留下殘磁。'],
['材料為什麼透明或有顏色？','光子 能隙 光吸收 光散射 透明性 化學色 結構色','先看光子能否被吸收，再看內部有沒有散射。顏色來自選擇性吸收，或奈米結構造成的干涉。']]
let route=-1
const steps=i=>routes[i][1].split(' ').filter(n=>db.has(n))
function start(i){route=i;go(steps(i)[0])}
function detailsFooter(){return '<div class="foot"><button onclick="sources()">參考資料</button><button onclick="catalog(\'已學會\')">已學會 '+done.length+' 個，共 '+terms.length+' 個</button></div>'}
function detail(){
if(touring)return tourPage()
let n=current,t=db.get(n),g=group(n),h=''
if(n===root){
h=lattice()+'<div class="badge">學科總覽</div><h1>材料科學</h1><small>Materials Science</small><p>為什麼同一塊鋼，換個冷卻方式就會變硬？從原子怎麼排列開始，看看製程如何改變結構，進而影響材料的性質與用途。</p><div class="box"><strong>這張圖怎麼用</strong><br>由左往右讀：道理 → 製程 → 結構 → 性質 → 應用。點任何一格，就會標出它<b>從哪裡來</b>、<b>影響什麼</b>、<b>用在哪裡</b>。說明裡的圖可以拉桿調整。</div><button class="primary" onclick="tourPos()?tourBegin():tourTo(0)">'+(tourPos()?'▶ 繼續導覽：第 '+tourPos()+' 步':'▶ 從大一開始導覽')+'</button><div class="stats">'+[cats.length,cats.reduce((a,k)=>a+concept.get(k).core.length,0),terms.length].map((v,j)=>'<div><b>'+v+'</b><small>'+['核心觀念','必懂名詞','全部名詞'][j]+'</small></div>').join('')+'</div><h3>從生活裡的東西開始</h3>'+apps.map(([a,b])=>item(a,b)).join('')+'<h3>入門學習路線</h3>'+routes.map(([title],i)=>'<button class="item" onclick="start('+i+')"><i>0'+(i+1)+'</i><span>'+title+'<small>'+steps(i).length+' 個觀念</small></span><em>›</em></button>').join('')
}else if(app.has(n)){
h=appCard(n)
}else if(cats.includes(n)){
let v=concept.get(n),core=v.core,rest=extra(n)
let fold=k=>'<details class="'+mark(k)+'"><summary>'+esc(k)+'<small>'+esc(db.get(k)[1])+'</small></summary><p>'+math(db.get(k)[2])+'</p><button class="link" '+action(k)+'>看完整說明 ›</button></details>'
h='<button class="badge" '+action(g[0])+'>'+g[0]+'</button><h1>'+n+'</h1><p class="idea">'+math(v.idea)+'</p>'+simBox(n)+relation(n)+'<h3>一段話串起來</h3><p>'+stories[n].replace(/\{(.+?)\}/g,(_,k)=>'<button class="inline" '+action(k)+'>'+k+'</button>')+'</p><div class="box eg"><strong>舉例</strong><br>'+math(v.eg)+'</div>'+sourceBox(n)+'<details class="rest"'+(course&&taught(within(n))?' open':'')+'><summary>名詞解釋（'+within(n).length+' 個，需要時再查）</summary>'+core.map(fold).join('')+rest.map(fold).join('')+'</details><button class="secondary" onclick="quiz()">練習這個觀念</button>'
}else if(!t){
h='<div class="badge">大觀念</div><h1>'+n+'</h1><p class="idea">'+math(fields.find(f=>f[0]===n)[3])+'</p>'+g.slice(3).map(v=>item(v,concept.get(v).idea)).join('')
}else{
let [,en,d,e,f,,c]=t,rel=neighbors(n),s=route>=0?steps(route):[],k=s.indexOf(n)
h='<div class="row"><button class="badge" '+action(c)+'>‹ '+c+'</button><button aria-label="收藏" class="'+(saved.includes(n)?'saved':'')+'" onclick="toggle(saved)"><i>'+icon('save')+'</i></button></div><h1>'+n+'</h1><small>'+esc(en)+'</small><p>'+math(d)+'</p>'
if(k>=0)h+='<div class="box"><strong>'+routes[route][0]+'</strong><br>第 '+(k+1)+' 步，共 '+s.length+' 步　'+(k?chip(s[k-1]):'')+(s[k+1]?'<button class="primary" '+action(s[k+1])+'>下一步　'+s[k+1]+' →</button>':'<p>'+routes[route][2]+'</p><button onclick="go(\'\')">回到路線</button>')+'</div>'
if(f)h+='<h3>公式與條件</h3><div class="box formula">'+(goals[n]?ask(...goals[n].split('@')):'')+math(f)+'</div>'
h+='<h3>怎麼理解？</h3><p>'+math(e)+'</p><h3>'+(termSims[n]?'動手調調看':'放進「'+c+'」來看')+'</h3>'+simBox(n)+faqBox(n)+'<h3>關聯概念</h3>'+rel.map(chip).join('')+rel.filter(z=>why(z,n)&&![e,d].includes(why(z,n))).slice(0,3).map(z=>'<p><b>'+esc(z)+'</b>　'+math(why(n,z))+'</p>').join('')+taughtIn(n)+sourceBox(c)+'<button class="primary" onclick="toggle(done)">'+(done.includes(n)?'✓ 已學會，點此取消':'標記為已學會')+'</button><button class="secondary" onclick="quiz()">練習這個觀念</button>'
}
panel.innerHTML=scaler('panel')+(n===root?'':tourBack())+h+detailsFooter();panel.scrollTop=0;if($('simfig'))runSim()
}
function go(n,push=true){
tourStop()
if(push)markPage(n&&n!==root?'read':'map')
if(app.has(n)){modal.close();res.hidden=true;q.value='';q.blur();if(mode==='tree')mode='link';path=[];open=false;current=n;remember(push);draw();follow();detail();return}
if(!atlasNodeNames.includes(n))n=root
modal.close();res.hidden=true;q.value='';q.blur()
if(n===root){path=[];open=false;route=-1;current=root;remember(push);draw();fit(push);detail();return}
// 正好是眼前長出來的節點就往外接，否則從它所屬的主題展開
let here=path.join('>'),kid=path.length>1&&nodes.find(v=>v.name===n&&v.parent&&v.parent.key===here)
if(!kid&&db.has(n)&&!concept.get(db.get(n)[6]).core.includes(n))unfolded.add(db.get(n)[6])
path=kid?kid.trail:isField(n)?[n]:cats.includes(n)?[group(n)[0],n]:[group(n)[0],db.get(n)[6],n]
open=true;show(n,push)}
function openBox(title,html){$('inside').innerHTML='<div class="row"><h2>'+title+'</h2><button class="close" aria-label="關閉" onclick="modal.close()">×</button></div>'+html;modal.showModal()}
function sources(){openBox('參考資料','<p>依材料科學基礎課程整理。各主題可延伸閱讀下列教材，公式的符號與正負號請對照課堂定義。</p>'+refs.map(([title,url])=>'<a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(title)+' ↗</a>').join(''))}
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[\s\-‐–_·()（）]/g,'')
const aliases={'布拉格定律':'峰位 繞射角 bragg law','謝樂公式':'峰變寬 峰寬 雪樂 Scherrer','差排':'位錯','肥粒鐵':'鐵素體','沃斯田鐵':'奧氏體','麻田散鐵':'馬氏體','波來鐵':'珠光體','雪明碳鐵':'滲碳體','玻璃轉移溫度':'玻璃轉換 tg','順向偏壓':'正偏 順偏','逆向偏壓':'反偏 逆偏','空乏區':'耗盡區','費米能階':'費米能級','內建電位':'內建電壓 Vbi','熱傳導係數':'導熱度 熱導','維德曼夫蘭茲定律':'維德曼-弗朗茲','居禮溫度':'居里溫度','尼爾溫度':'奈爾溫度','亞鐵磁性':'鐵氧體','矯頑力':'矯頑磁力','磁域':'磁疇','磁域壁':'磁壁 疇壁','磁矩':'波耳磁元','司乃耳定律':'斯涅爾定律 史奈爾','光吸收':'比爾定律 beer','表面電漿共振':'電漿子 lspr'}
const lookup=new Map(terms.map(n=>[n,[n,db.get(n)[1]+' '+(aliases[n]||''),db.get(n)[4],db.get(n).slice(2,4).join(' '),db.get(n)[6]].map(norm)]))
function find(value,list=terms){let v=norm(value);if(!v)return list
return list.map(n=>{let a=lookup.get(n);return [n,a[0]===v?-2:db.get(n)[1].toLowerCase().split(/[^a-z0-9]+/).includes(v)?-1:a[1].split('/').includes(v)?-1:a.findIndex(z=>z.includes(v))===-1?9:a.findIndex(z=>z.includes(v))]}).filter(p=>p[1]<9).sort((a,b)=>a[1]-b[1]).map(p=>p[0])}
let hits=[],selected=0
function search(){
let big=[...cats,...app.keys()].filter(n=>q.value&&norm(n+(app.get(n)?.[1]||concept.get(n)?.idea)).includes(norm(q.value)));hits=[...big,...find(q.value)];selected=0;res.hidden=false
res.innerHTML=(!q.value?'<small>常用概念</small>':'<small>'+hits.length+' 筆結果</small>')+'<div id="choices"></div>'
if(!q.value)hits=['晶胞','布拉格定律','共析反應','費米能階','玻璃轉移溫度'].filter(n=>db.has(n))
$('choices').innerHTML=hits.map(n=>item(n,db.get(n)?.[1]||(app.has(n)?'應用：'+app.get(n)[1]:'核心觀念：'+concept.get(n).idea))).join('')||'<p>換個關鍵字或英文縮寫試試。</p>'
highlight()}
function highlight(){let a=$('choices').children;for(let i=0;i<a.length;i++)a[i].classList.toggle('focus',i===selected);if(hits.length)a[selected]?.scrollIntoView({block:'nearest'})}
q.oninput=q.onfocus=search
$('tabs').onclick=e=>{let b=e.target.closest('button');if(!b)return;let to=b.dataset.to;if(to==='tour')return touring?turnTo('read'):tourPos()?tourBegin():tourTo(0)
if(to==='read'&&touring){tourStop();remember(true);detail()}turnTo(to)}
document.addEventListener('click',e=>{if(!e.target.closest('.search'))res.hidden=true})
document.addEventListener('keydown',e=>{if(modal.open||e.isComposing)return
if(touring&&(e.key==='ArrowRight'||e.key==='ArrowLeft')&&!e.target.closest('input,.drag,[role=separator]')&&!e.altKey&&!e.metaKey&&!e.ctrlKey){e.preventDefault();return tourNext(e.key==='ArrowRight'?1:-1)}
if(e.key==='/'&&document.activeElement!==q&&document.activeElement.tagName!=='INPUT'){e.preventDefault();q.focus()}
else if(e.key==='Escape'){res.hidden=true;q.blur()}
else if(document.activeElement===q){if(e.key==='Enter'&&hits[selected])go(hits[selected]);else if(e.key.startsWith('Arrow')&&hits.length){e.preventDefault();selected=(selected+(e.key==='ArrowDown'?1:-1)+hits.length)%hits.length;highlight()}}})
function catalog(title){
let list={'已學會':done,'我的收藏':saved,'公式庫':formulas,'全部名詞':terms}[title]
openBox(title+' · '+list.length,'<div class="row"><input type="search" placeholder="在清單中搜尋" id="filter"><select style="max-width:43%" id="sel" aria-label="主題"><option value="">全部觀念</option>'+cats.map(c=>'<option>'+c+'</option>').join('')+'</select></div><div id="items"></div>')
function fill(){let c=$('sel').value;$('items').innerHTML=find($('filter').value,list.filter(n=>db.has(n)&&(!c||db.get(n)[6]===c))).map(n=>item(n,title==='公式庫'?'求 '+goals[n].replace(/@(.+)/,'（$1）').replace('@','')+'：'+db.get(n)[4]:db.get(n)[1])).join('')||'<p>'+(list.length?'找不到相符的項目。':title==='我的收藏'?'點名詞右上方的書籤，就能在這裡複習。':'讀完名詞後，點「標記為已學會」就會記錄在此裝置。')+'</p>'}
$('filter').oninput=$('sel').onchange=fill;fill()}
const shuffle=a=>{for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function quiz(){let topic=db.get(current)?.[6]||current,list=shuffle(within(topic)),opts=list.slice(0,4),key=opts[Math.floor(Math.random()*4)]
openBox('觀念自測 · '+topic,'<p>'+math(db.get(key)[2])+'</p><h3>這是哪個概念？</h3><div id="opts">'+opts.map(n=>'<button class="item">'+n+'</button>').join('')+'</div><div id="feedback"></div>')
for(let b of $('opts').children)b.onclick=()=>{for(let a of $('opts').children)a.disabled=true;$('feedback').innerHTML='<p><b>'+(b.textContent===key?'答對了！':'再想想，答案是')+key+'</b><br>'+math(db.get(key)[3])+'</p>'+chip(key)+'<button class="primary" onclick="quiz()">再練一題</button>'}}
const fmt=v=>Number(v.toPrecision(5))
const simVals={}
let simKey='',playing=0
const simOf=k=>termSims[k]||sims[k],call=(f,...x)=>typeof f==='function'?f(...x):f
const badge=(i,v)=>{let s=call(eqs[simKey].s[i],v);return s?math('‹'+i+':'+s+'›'):''}
// 拉桿位置和數值的換算（對數變因用 log10）
const toPos=(p,x)=>p[5]?Math.log10(x):x,share=(p,x)=>(toPos(p,x)-toPos(p,p[1]))/(toPos(p,p[2])-toPos(p,p[1]))
// 關鍵值取四位有效數字；第三格 1／−1 表示要落在大於／小於那一側
const marksOf=(i,v)=>{let p=simOf(simKey).p[i];return (call(eqs[simKey].m[i],v)||[]).map(([x,t,k])=>{let u=10**(Math.floor(Math.log10(Math.abs(x)||1))-3),y=k===1?Math.ceil(x/u-1e-6)*u:k===-1?Math.floor(x/u+1e-6)*u:x;return [+y.toPrecision(4),t,k==='r']}).filter(m=>Number.isFinite(m[0])&&m[0]>=p[1]&&m[0]<=p[2])}
function simBox(n){simKey=termSims[n]?n:db.has(n)?db.get(n)[6]:n
let S=simOf(simKey),v=simVals[simKey]??=S.p.map(p=>Array.isArray(p)?p[4]:p.d)
return '<section class="sim"><div class="stick"><svg id="simfig" class="fig" style="--fk:'+(S.h||222)/222+'" viewBox="0 0 360 '+(S.h||222)+'" role="img" aria-label="'+esc(simKey)+'示意圖"></svg></div><div class="eq" id="simbox"><div id="simf"></div><div id="simeq"></div><p>'+math(eqs[simKey].w)+'</p></div><div class="knobs">'+S.p.map((p,i)=>{let tag=eqs[simKey].s[i]?'<span class="sym s'+i+'" id="sy'+i+'"></span>':'';return Array.isArray(p)?'<div class="knob k'+i+'" onfocusin="lightUp('+i+')" onpointerdown="lightUp('+i+')"><label for="kn'+i+'">'+tag+'<span>'+math(p[0])+'</span></label><input type="number" id="kn'+i+'" min="'+p[1]+'" max="'+p[2]+'" step="any" value="'+v[i]+'" oninput="turn('+i+',this)" onchange="turn('+i+',this,1)"><button class="play" aria-label="自動播放'+esc(p[0])+'的變化" onclick="play('+i+')">▶</button><div class="track"><div class="marks" id="km'+i+'"></div><input type="range" id="kr'+i+'" aria-label="'+esc(p[0])+'" min="'+toPos(p,p[1])+'" max="'+toPos(p,p[2])+'" step="any" value="'+toPos(p,v[i])+'" oninput="turn('+i+',this)" onkeydown="nudge('+i+',event)"></div><small>'+p[1]+'</small><small>'+p[2]+'</small></div>':'<div class="pickone"><b>'+tag+p.l+'</b><div>'+p.o.map((o,j)=>'<button aria-pressed="'+(v[i]===j)+'" onclick="choose('+i+','+j+')">'+o+'</button>').join('')+'</div></div>'}).join('')+'</div><div id="simout" aria-live="polite"></div><button class="link" onclick="resetSim()">恢復預設值</button><h3>圖怎麼看</h3><ol>'+S.read.map(t=>'<li>'+math(t)+'</li>').join('')+'</ol></section>'}
const lightUp=i=>{$('simbox').dataset.on=i}
function runSim(){let S=simOf(simKey),v=simVals[simKey],e=eqs[simKey],r=S.f(v),lines=l=>l.map(t=>{let p=t.split('@');return p.length>1?'<div class="fx">'+ask(p[0],p[1])+'<div>'+math(p[2])+'</div></div>':'<div class="tip">'+math(t)+'</div>'}).join('')
$('simfig').innerHTML=r.svg;$('simout').innerHTML=r.out;$('simf').innerHTML=lines(call(e.f,v));$('simeq').innerHTML='<div class="plug">代入目前的數字</div>'+lines(e.v(v,r))
S.p.forEach((p,i)=>{if($('sy'+i))$('sy'+i).innerHTML=badge(i,v);if(!Array.isArray(p))return
$('kr'+i).style.setProperty('--f',share(p,v[i]));let ends=[-1,-1,-1],rows=0
$('km'+i).innerHTML=marksOf(i,v).sort((a,b)=>a[0]-b[0]).map(([x,t,ref])=>{let f=share(p,x),w=t.length*.047+.02,a=f-w*f,k=ends.findIndex(q=>a>q);if(k<0)k=2;ends[k]=a+w;rows=Math.max(rows,k+1);return '<button tabindex="-1" class="'+(ref?'ref':'')+(Math.abs(x-v[i])<=Math.abs(x)*1e-6?' hit':'')+'" style="--f:'+f+';--r:'+k+'" title="'+t+'：'+x+'" onclick="setKnob('+i+','+x+')"><i></i><span>'+t+'</span></button>'}).join('')
$('km'+i).parentNode.style.setProperty('--rows',rows)})}
function setKnob(i,x){cancelAnimationFrame(playing);let p=simOf(simKey).p[i];simVals[simKey][i]=x;$('kn'+i).value=x;$('kr'+i).value=toPos(p,x);lightUp(i);runSim()}
const tidy=(p,x)=>Math.min(p[2],Math.max(p[1],p[5]?+x.toPrecision(2):+(Math.round(x/p[3])*p[3]).toPrecision(6)))
function turn(i,el,done){let p=simOf(simKey).p[i],x=el.valueAsNumber
if(el.type==='range'){cancelAnimationFrame(playing);let range=el.max-el.min,near=marksOf(i,simVals[simKey]).map(m=>[Math.abs(toPos(p,m[0])-x)/range,m[0]]).sort((a,b)=>a[0]-b[0])[0]
x=near&&near[0]<.018?near[1]:tidy(p,p[5]?10**x:x);el.value=toPos(p,x);$('kn'+i).value=x}
else{if(!Number.isFinite(x)){if(done)el.value=simVals[simKey][i];return}
x=Math.min(p[2],Math.max(p[1],x));if(p[3]===1&&p[2]<=3)x=Math.round(x);$('kr'+i).value=toPos(p,x);if(done)el.value=x}
simVals[simKey][i]=x;runSim()}
// 方向鍵一次走一格，不吸附，才不會卡在關鍵值
function nudge(i,e){let d={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[e.key];if(!d)return;e.preventDefault();let p=simOf(simKey).p[i],x=simVals[simKey][i];setKnob(i,p[5]?tidy(p,x*10**(d*.05)):tidy(p,x+d*p[3]))}
function choose(i,j){simVals[simKey][i]=j;let b=panel.querySelectorAll('.pickone')[simOf(simKey).p.slice(0,i).filter(p=>!Array.isArray(p)).length];b.querySelectorAll('button').forEach((e,k)=>e.setAttribute('aria-pressed',k===j));lightUp(i);runSim()}
function resetSim(){cancelAnimationFrame(playing);delete simVals[simKey];let t=panel.scrollTop;detail();panel.scrollTop=t}
// 讓一個變因從最小跑到最大，其他固定；經過關鍵值時停一下
function play(i){cancelAnimationFrame(playing);lightUp(i);let key=simKey,el=$('kr'+i),p=simOf(key).p[i],a=+el.min,b=+el.max,stops=marksOf(i,simVals[key]).filter(m=>!m[2]).map(m=>m[0]).sort((x,y)=>x-y),k=0,last,wait=0
let step=t=>{if(simKey!==key||!el.isConnected)return;let dt=last?t-last:0;last=t;if(wait>0){wait-=dt;return playing=requestAnimationFrame(step)}
k=Math.min(1,k+dt/3500);let raw=a+(b-a)*k,x=tidy(p,p[5]?10**raw:raw);if(stops.length&&x>=stops[0]){x=stops.shift();wait=700}
simVals[key][i]=x;el.value=toPos(p,x);$('kn'+i).value=x;runSim();if(k<1||wait>0)playing=requestAnimationFrame(step)}
playing=requestAnimationFrame(step)}
// 三欄寬度可拖曳，文字可縮放，設定留在這台裝置
let sizes={};try{sizes=JSON.parse(localStorage.getItem('atlas-sizes'))||{}}catch{}
const keep=()=>{try{localStorage.setItem('atlas-sizes',JSON.stringify(sizes))}catch{}}
function applySizes(){document.body.classList.toggle('noshelf',!!sizes.noshelf);syncShelf();let r=document.documentElement.style;for(let [k,v] of Object.entries({lw:sizes.lw,rw:sizes.rw,sh:sizes.sh}))v?r.setProperty('--'+k,v+'px'):r.removeProperty('--'+k)
for(let id of ['courses','panel']){let z=sizes[id]||100;$(id).style.setProperty('--z',z/100);let o=$('pct-'+id);if(o)o.textContent=z+'%'}}
function scaler(id){return '<div class="scaler"><span>'+(id==='panel'?'圖文大小':'文字大小')+'</span><button aria-label="縮小" onclick="rescale(\''+id+'\',-10)">−</button><b id="pct-'+id+'">'+(sizes[id]||100)+'%</b><button aria-label="放大" onclick="rescale(\''+id+'\',10)">＋</button></div>'}
function rescale(id,d){sizes[id]=Math.min(160,Math.max(70,(sizes[id]||100)+d));keep();applySizes()}
for(let [id,k,sign,lo,hi] of [['dragL','lw',1,170,460],['dragR','rw',-1,300,900]]){let el=$(id),from,set=v=>{sizes[k]=Math.round(Math.min(hi,innerWidth*.6,Math.max(lo,v)));applySizes()},now=()=>$(k==='lw'?'courses':'side').getBoundingClientRect().width
el.onpointerdown=e=>{from=[e.clientX,now()];el.setPointerCapture(e.pointerId);e.preventDefault()}
el.onpointermove=e=>{if(from)set(from[1]+sign*(e.clientX-from[0]))}
el.onpointerup=el.onpointercancel=()=>{from=null;keep()}
el.ondblclick=()=>{delete sizes[k];keep();applySizes()}
el.onkeydown=e=>{let d={ArrowLeft:-20,ArrowRight:20}[e.key];if(d){e.preventDefault();set(now()+sign*d);keep()}}}
{let g=$('grip'),from,moved;g.onpointerdown=e=>{from=[e.clientY,$('side').getBoundingClientRect().height];moved=false;g.setPointerCapture(e.pointerId)}
g.onpointermove=e=>{if(!from)return;let d=from[0]-e.clientY;if(Math.abs(d)>5)moved=true;if(moved){sizes.sh=Math.round(Math.min(innerHeight*.8,Math.max(90,from[1]+d)));applySizes()}}
g.onpointerup=g.onpointercancel=()=>{from=null;keep()}
g.onclick=()=>{if(!moved){sizes.sh=$('side').getBoundingClientRect().height<innerHeight*.55?Math.round(innerHeight*.7):Math.round(innerHeight*.4);keep();applySizes()}}}
// 亮度四檔，和產業星圖同一套：按一下換下一檔，選擇會記住
const levels=[1,2,4,5],levelNames=['最暗','暗','柔亮','最亮']
function dimmer(step=0){let d=document.documentElement.dataset,i=(levels.indexOf(+d.level)+step+4)%4;d.level=levels[i];if(step)try{localStorage.setItem('atlas-theme-level',levels[i])}catch{}
$('bright').innerHTML='<span>亮度 '+(i+1)+'/4</span><i aria-hidden="true">'+levels.map((_,j)=>'<b class="'+(j<=i?'on':'')+'"></b>').join('')+'</i>';$('bright').title='目前：'+levelNames[i]+'；按下切換下一檔';$('bright').setAttribute('aria-label','畫面亮度 '+(i+1)+'/4，'+levelNames[i]+'。按下切換下一檔')}
function restore(){let n;try{n=decodeURIComponent(location.hash.slice(1))}catch{}
if(n==='導覽'){let s=history.state||{};if(s.mode)tour.mode=s.mode;return tourTo(s.tour??tourPos(),false,true)}
go(n,false)}
let seenWidth=0
const relayout=()=>{draw();path.length||app.has(current)?follow():fit(false)}
window.onpopstate=e=>{restore();turnTo(e.state?.page||(location.hash?'read':'map'))};shelf();restore();turnTo(history.state?.page||(current===root?'map':'read'));applySizes();dimmer()
new ResizeObserver(()=>{let k=view.clientWidth+'x'+view.clientHeight;if(k!==seenWidth){seenWidth=k;relayout()}}).observe(view)
document.fonts?.ready.then(relayout)
