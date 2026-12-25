const $=id=>document.getElementById(id),panel=$('panel'),scene=$('scene'),view=$('viewport'),q=$('query'),res=$('results'),modal=$('modal')
const paths={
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
const groups=[
['結構與缺陷','cube','#3065df','晶體結構','缺陷與擴散'],
['熱力與相變','flame','#e77828','熱力學','相圖與相變','熱性質'],
['金屬與力學','gear','#0c9b85','機械性質','金屬與熱處理'],
['電磁光與元件','bolt','#8952dc','電子材料','半導體元件','磁性材料','光學性質'],
['材料種類','layers','#d8538f','高分子','陶瓷與複合材料'],
['分析與防蝕','scope','#148cb9','材料分析','腐蝕與電化學']]
const cats=groups.flatMap(g=>g.slice(3)),root='材料科學',db=new Map(data.map(t=>[t[0],t])),terms=[...db.keys()],formulas=terms.filter(n=>db.get(n)[4])
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const group=n=>groups.find(g=>g.includes(db.get(n)?.[6]||n)),color=n=>group(n)?.[2]||'#3465e5',id=n=>[root,...groups.map(g=>g[0]),...cats,...terms].indexOf(n)
const atlasNodeNames=[root,...groups.map(g=>g[0]),...cats,...terms]
const action=n=>'onclick="go(atlasNodeNames['+id(n)+'])"'
function item(n,sub='',num=''){return '<button class="item" '+action(n)+'>'+(num?'<i>'+num+'</i>':'<i class="dot" style="--c:'+color(n)+'"></i>')+'<span>'+esc(n)+'<small>'+esc(sub)+'</small></span><em>›</em></button>'}
function chip(n){return '<button class="chip" '+action(n)+'>'+esc(n)+'</button>'}
function lattice(){
let out='<svg class="visual" viewBox="0 0 360 204" role="img" aria-label="立方晶格示意圖"><defs><radialGradient id="ball" cx=".29" cy=".21" r=".8"><stop stop-color="#d9f5ff"/><stop offset=".28" stop-color="#639dff"/><stop offset=".76" stop-color="#225fe4"/><stop offset="1" stop-color="#143dba"/></radialGradient><pattern id="net" width="64" height="32" patternUnits="userSpaceOnUse"><path d="M0 0L64 32M0 32L64 0" stroke="#d6e5ff"/></pattern><radialGradient id="shade"><stop stop-color="#82abf9" stop-opacity=".54"/><stop offset="1" stop-color="#a9c4fc" stop-opacity="0"/></radialGradient></defs><rect width="360" height="204" fill="url(#net)"/><ellipse cx="180" cy="166" rx="122" ry="34" fill="url(#shade)"/>'
let p=(x,y,z)=>[180+49*x-27*y,99+12*x+23*y-44*z],dots=[]
for(let z=-1;z<=1;z++)for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++){
let [a,b]=p(x,y,z)
for(let [i,j,k] of [[x+1,y,z],[x,y+1,z],[x,y,z+1]])if(Math.max(i,j,k)<=1)out+='<path d="M'+a+' '+b+'L'+p(i,j,k)+'" stroke="#739eea" stroke-width="2.5"/>'
dots.push([x+y+z,a,b])}
return out+dots.sort((a,b)=>a[0]-b[0]).map(([d,x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="'+(9+d*.4)+'" fill="url(#ball)"/>').join('')+'</svg>'}
let current=root,page=0,scale=1,x=0,y=0,W,H,drag,block=false
let saved=[],done=[]
try{[saved,done]=JSON.parse(localStorage.getItem('atlas1'))||[[],[]]}catch{}
function save(){try{localStorage.setItem('atlas1',JSON.stringify([saved,done]))}catch{}}
function toggle(list){let j=list.indexOf(current);if(j<0)list.push(current);else list.splice(j,1);save();detail()}
function transform(){scene.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')';$('percent').textContent=Math.round(scale*100)+'%'}
function fit(){x=y=0;scale=Math.min(1.38,(view.clientWidth-22)/W,(view.clientHeight-(current===root?106:154))/H);transform()}
function zoom(d){let old=scale;scale=Math.min(3,Math.max(.3,scale+d));x*=scale/old;y*=scale/old;transform()}
view.onwheel=e=>{if(e.ctrlKey||window.innerWidth>960){e.preventDefault();zoom(e.deltaY<0?.1:-.1)}}
view.onpointerdown=e=>{drag=[e.clientX-x,e.clientY-y,e.clientX,e.clientY];block=false}
view.onpointermove=e=>{if(!drag)return;if(Math.hypot(e.clientX-drag[2],e.clientY-drag[3])>5){block=true;view.setPointerCapture(e.pointerId)}if(block){x=e.clientX-drag[0];y=e.clientY-drag[1];transform()}}
view.onpointerup=view.onpointercancel=()=>drag=null
view.addEventListener('click',e=>{if(block&&e.detail)e.stopPropagation()},true)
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
for(let path of queue){let n=path.at(-1);if(n===b){out.innerHTML='<h3>'+path.length+' 個觀念</h3>'+path.map((v,j)=>chip(v)+(j<path.length-1?'<p>↓　'+esc(why(v,path[j+1])||db.get(v)[2])+'</p>':'<p>'+esc(db.get(v)[2])+'</p>')).join('');return}
for(let z of neighbors(n))if(!seen.has(z)){seen.add(z);queue.push([...path,z])}}
out.innerHTML='<p>目前還沒有連結這兩個詞的路徑。</p>'}

function draw(){
let small=view.clientWidth<680,html='',wire='',n=current,cat=db.get(n)?.[6],g=group(n)
function node(name,X,Y,kind='',sym='',parent=[0,0]){
let c=color(name),[a,b]=parent,mid=(a+X)/2
if(small&&Math.abs(Y)>155){wire+='<path d="M0 0 V'+(Y*.74)+' Q0 '+Y+' '+X+' '+Y+'" fill="none" stroke="'+c+'" opacity=".65" stroke-width="2.5"/>'}
else if(kind!=='root')wire+='<path d="M'+a+' '+b+' C'+mid+' '+b+' '+mid+' '+Y+' '+X+' '+Y+'" stroke="'+c+'" stroke-width="2.6" fill="none" opacity=".64"/>'
html+='<button class="node '+kind+'" style="--c:'+c+';left:'+X+'px;top:'+Y+'px;'+(name.length>7?'font-size:15px;width:168px;white-space:normal;line-height:1.15;padding:3px;':'')+'" '+action(name)+'>'+(sym?'<i>'+icon(sym)+'</i>':'')+esc(name)+'</button>'
}
$('map').querySelector('.pager')?.remove()
if(n===root&&!small){
let sides=[groups.slice(0,3),groups.slice(3)],step=74,gap=22,tall=side=>side.reduce((a,g)=>a+(g.length-3)*step,0)+(side.length-1)*gap
W=1040;H=Math.max(...sides.map(tall))
sides.forEach((side,k)=>{let sign=k?1:-1,top=-tall(side)/2;side.forEach(([name,s,c,...leaves])=>{let A=sign*211,B=top+leaves.length*step/2;node(name,A,B,'group',s);leaves.forEach((v,j)=>node(v,sign*426,top+(j+.5)*step,'leaf','',[A,B]));top+=leaves.length*step+gap})})
}else{
let list=n===root?groups.map(g=>g[0]):cat?neighbors(n):cats.includes(n)?within(n):g.slice(3)
let per=small?8:10,pages=Math.ceil(list.length/per);page=Math.min(page,Math.max(pages-1,0))
if(pages>1)$('map').insertAdjacentHTML('beforeend','<div class="pager"><button onclick="page--;draw()" '+(!page?'disabled':'')+'>‹</button>'+(page+1)+' / '+pages+'<button onclick="page++;draw()" '+(page===pages-1?'disabled':'')+'>›</button></div>')
list=list.slice(page*per,page*per+per)
W=small?412:748;H=small?438:450
list.forEach((v,i)=>{let j=Math.floor(i/2),dir=i%2===0?-1:1,len=Math.ceil(list.length/2),Y=(j-(len-1)/2)*(small?168:90);if(small)Y=(len===4?[-172,-92,92,172]:len===3?[-171,-91,120]:len===2?[-105,105]:[110])[j];node(v,dir*(small?101:265),Y,group(v)?.[0]===v?'group':'leaf',n===root?group(v)[1]:'')})
}
node(n,0,0,'root',n===root?'cube':'')
scene.innerHTML='<svg class="wires" width="1" height="1">'+wire+'</svg>'+html
$('crumb').innerHTML='<button onclick="go(\'\')"><i>'+icon('map')+'</i>知識地圖</button>'+[g?.[0],cat|| (cats.includes(n)?n:null),cat?n:null].filter(Boolean).map(v=>' › '+(v===n?'<b>'+v+'</b>':'<button '+action(v)+'>'+v+'</button>')).join('')
fit()}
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
function detailsFooter(){return '<div class="foot"><button onclick="sources()">參考資料</button><button onclick="catalog(\'已學會\')">已學會 '+done.length+' / '+terms.length+'</button></div>'}
function detail(){
let n=current,t=db.get(n),g=group(n),h=''
if(n===root){
h=lattice()+'<div class="badge">學科總覽</div><h1>材料科學</h1><small>Materials Science</small><p>為什麼同一塊鋼，換個冷卻方式就會變硬？從原子怎麼排列開始，看看製程如何改變結構，進而影響材料的性質與用途。</p><div class="stats">'+[cats.length,terms.length,formulas.length].map((v,j)=>'<div><b>'+v+'</b><small>'+['主題','名詞','公式條目'][j]+'</small></div>').join('')+'</div><h3>入門學習路線</h3>'+routes.map(([title],i)=>'<button class="item" onclick="start('+i+')"><i>0'+(i+1)+'</i><span>'+title+'<small>'+steps(i).length+' 個觀念</small></span><em>›</em></button>').join('')
}else if(!t){
let list=cats.includes(n)?within(n):g.slice(3)
h='<div class="badge">'+(cats.includes(n)?g[0]:'探索領域')+'</div><h1>'+n+'</h1><p>'+list.length+(cats.includes(n)?' 個名詞，點選查看說明與關聯。':' 個主題，選一個開始探索。')+'</p>'+list.map(v=>item(v,db.get(v)?.[1]||within(v).length+' 個名詞',done.includes(v)?'✓':'')).join('')
}else{
let [,en,d,e,f,,c]=t,rel=neighbors(n),s=route>=0?steps(route):[],k=s.indexOf(n)
h='<div class="row"><button class="badge" '+action(c)+'>‹ '+c+'</button><button aria-label="收藏" class="'+(saved.includes(n)?'saved':'')+'" onclick="toggle(saved)"><i>'+icon('save')+'</i></button></div><h1>'+n+'</h1><small>'+esc(en)+'</small><p>'+esc(d)+'</p>'
if(k>=0)h+='<div class="box"><strong>'+routes[route][0]+'</strong><br>第 '+(k+1)+' / '+s.length+' 步　'+(k?chip(s[k-1]):'')+(s[k+1]?'<button class="primary" '+action(s[k+1])+'>下一步　'+s[k+1]+' →</button>':'<p>'+routes[route][2]+'</p><button onclick="go(\'\')">回到路線</button>')+'</div>'
if(f)h+='<h3>公式與條件</h3><div class="box">'+esc(f)+'</div>'
h+='<h3>怎麼理解？</h3><p>'+esc(e)+'</p>'+hysteresis(n)+calculator(n)+'<h3>關聯概念</h3>'+rel.map(chip).join('')+rel.filter(z=>why(z,n)&&![e,d].includes(why(z,n))).slice(0,3).map(z=>'<p><b>'+esc(z)+'</b>　'+esc(why(n,z))+'</p>').join('')+'<button class="primary" onclick="toggle(done)">'+(done.includes(n)?'✓ 已學會，點此取消':'標記為已學會')+'</button><button class="secondary" onclick="quiz()">練習這個主題</button>'
}
panel.innerHTML=h+detailsFooter();panel.scrollTop=0;if($('answer'))compute()
}
function go(n,push=true){
if(!atlasNodeNames.includes(n))n=root
if(n===root)route=-1
current=n;page=0;modal.close();res.hidden=true;q.value='';q.blur()
try{if(push&&decodeURIComponent(location.hash.slice(1))!==n)history.pushState({},'', '#'+encodeURIComponent(n))}catch{}
draw();detail()
if(window.innerWidth<=960){if(db.has(n))panel.scrollIntoView({block:'start'});else window.scrollTo(0,0)}
}
function openBox(title,html){$('inside').innerHTML='<div class="row"><h2>'+title+'</h2><button class="close" aria-label="關閉" onclick="modal.close()">×</button></div>'+html;modal.showModal()}
function sources(){openBox('參考資料','<p>依材料科學基礎課程整理。各主題可延伸閱讀下列教材，公式的符號與正負號請對照課堂定義。</p>'+refs.map(([title,url])=>'<a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(title)+' ↗</a>').join(''))}
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[\s\-‐–_·()（）]/g,'')
const aliases={'布拉格定律':'峰位 繞射角 bragg law','謝樂公式':'峰變寬 峰寬 雪樂 Scherrer','差排':'位錯','肥粒鐵':'鐵素體','沃斯田鐵':'奧氏體','麻田散鐵':'馬氏體','波來鐵':'珠光體','雪明碳鐵':'滲碳體','玻璃轉移溫度':'玻璃轉換 tg','順向偏壓':'正偏 順偏','逆向偏壓':'反偏 逆偏','空乏區':'耗盡區','費米能階':'費米能級','內建電位':'內建電壓 Vbi','熱傳導係數':'導熱度 熱導','維德曼夫蘭茲定律':'維德曼-弗朗茲','居禮溫度':'居里溫度','尼爾溫度':'奈爾溫度','亞鐵磁性':'鐵氧體','矯頑力':'矯頑磁力','磁域':'磁疇','磁域壁':'磁壁 疇壁','磁矩':'波耳磁元','司乃耳定律':'斯涅爾定律 史奈爾','光吸收':'比爾定律 beer','表面電漿共振':'電漿子 lspr'}
const lookup=new Map(terms.map(n=>[n,[n,db.get(n)[1]+' '+(aliases[n]||''),db.get(n)[4],db.get(n).slice(2,4).join(' '),db.get(n)[6]].map(norm)]))
function find(value,list=terms){let v=norm(value);if(!v)return list
return list.map(n=>{let a=lookup.get(n);return [n,a[0]===v?-2:db.get(n)[1].toLowerCase().split(/[^a-z0-9]+/).includes(v)?-1:a[1].split('/').includes(v)?-1:a.findIndex(z=>z.includes(v))===-1?9:a.findIndex(z=>z.includes(v))]}).filter(p=>p[1]<9).sort((a,b)=>a[1]-b[1]).map(p=>p[0])}
let hits=[],selected=0
function search(){
hits=find(q.value);selected=0;res.hidden=false
res.innerHTML=(!q.value?'<small>常用概念</small>':'<small>'+hits.length+' 筆結果</small>')+'<div id="choices"></div>'
if(!q.value)hits=['晶胞','布拉格定律','共析反應','費米能階','玻璃轉移溫度'].filter(n=>db.has(n))
$('choices').innerHTML=hits.map(n=>item(n,db.get(n)[1])).join('')||'<p>換個關鍵字或英文縮寫試試。</p>'
highlight()}
function highlight(){let a=$('choices').children;for(let i=0;i<a.length;i++)a[i].classList.toggle('focus',i===selected);if(hits.length)a[selected]?.scrollIntoView({block:'nearest'})}
q.oninput=q.onfocus=search
document.addEventListener('click',e=>{if(!e.target.closest('.search'))res.hidden=true})
document.addEventListener('keydown',e=>{if(modal.open||e.isComposing)return
if(e.key==='/'&&document.activeElement!==q&&document.activeElement.tagName!=='INPUT'){e.preventDefault();q.focus()}
else if(e.key==='Escape'){res.hidden=true;q.blur()}
else if(document.activeElement===q){if(e.key==='Enter'&&hits[selected])go(hits[selected]);else if(e.key.startsWith('Arrow')&&hits.length){e.preventDefault();selected=(selected+(e.key==='ArrowDown'?1:-1)+hits.length)%hits.length;highlight()}}})
function catalog(title){
let list={'已學會':done,'我的收藏':saved,'公式庫':formulas,'全部名詞':terms}[title]
openBox(title+' · '+list.length,'<div class="row"><input type="search" placeholder="在清單中搜尋" id="filter"><select style="max-width:43%" id="sel" aria-label="主題"><option value="">全部主題</option>'+cats.map(c=>'<option>'+c+'</option>').join('')+'</select></div><div id="items"></div>')
function fill(){let c=$('sel').value;$('items').innerHTML=find($('filter').value,list.filter(n=>db.has(n)&&(!c||db.get(n)[6]===c))).map(n=>item(n,db.get(n)[title==='公式庫'?4:1])).join('')||'<p>'+(list.length?'找不到相符的項目。':title==='我的收藏'?'點名詞右上方的書籤，就能在這裡複習。':'讀完名詞後，點「標記為已學會」就會記錄在此裝置。')+'</p>'}
$('filter').oninput=$('sel').onchange=fill;fill()}
const shuffle=a=>{for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function quiz(){let list=shuffle(within(db.get(current)[6])),opts=list.slice(0,4),key=opts[Math.floor(Math.random()*4)]
openBox('觀念自測 · '+db.get(current)[6],'<p>'+esc(db.get(key)[2])+'</p><h3>這是哪個概念？</h3><div id="opts">'+opts.map(n=>'<button class="item">'+n+'</button>').join('')+'</div><div id="feedback"></div>')
for(let b of $('opts').children)b.onclick=()=>{for(let a of $('opts').children)a.disabled=true;$('feedback').innerHTML='<p><b>'+(b.textContent===key?'答對了！':'再想想，答案是')+key+'</b><br>'+esc(db.get(key)[3])+'</p>'+chip(key)+'<button class="primary" onclick="quiz()">再練一題</button>'}}
const fmt=v=>Number(v.toPrecision(5))
const calc={
'布拉格定律':[['波長 λ (nm)','儀器角 2θ (°)'],[.154,60],(l,a)=>l>0&&a>0&&a<180?'一階 d = '+fmt(l/(2*Math.sin(a*Math.PI/360)))+' nm':'波長須為正，2θ 介於 0° 與 180° 之間'],
'槓桿法則':[['左端 Cα (wt%)','總成分 C₀ (wt%)','右端 Cβ (wt%)'],[20,40,70],(a,b,c)=>a>=0&&a<=b&&b<=c&&c<=100&&c>a?'α 相 '+fmt(100*(c-b)/(c-a))+'%，β 相 '+fmt(100*(b-a)/(c-a))+'%':'成分須在 0～100 之間，左端小於右端，總成分位於兩端之間'],
'工程應力':[['拉力 (N)','原截面積 (mm²)'],[1000,10],(f,a)=>a>0&&f>=0?'σ = '+fmt(f/a)+' MPa':'請輸入正面積與非負拉力'],
'內建電位':[['Nₐ (cm⁻³)','Nᴅ (cm⁻³)','nᵢ (cm⁻³)'],[1e16,1e16,1e10],(a,b,i)=>i>0&&a>i&&b>i?'300 K 下 Vbi ≈ '+fmt(.025852*Math.log(a*b/i**2))+' V':'請使用正濃度，兩側摻雜均須遠大於本質濃度'],
'晶面間距':[['立方晶格常數 (nm)','h','k','l'],[.4,2,0,0],(a,...u)=>a>0&&u.every(Number.isInteger)&&Math.hypot(...u)>0?'d = '+fmt(a/Math.hypot(...u))+' nm':'晶格常數須為正，指數須為整數且不可全為零'],
'謝樂公式':[['波長 (nm)','2θ (°)','校正峰寬 (rad)'],[.154,60,.004],(l,a,b)=>l>0&&a>0&&a<180&&b>0?'K = 0.9 時 D ≈ '+fmt(.9*l/(b*Math.cos(a*Math.PI/360)))+' nm':'請確認正波長、正峰寬與 0 至 180° 間的角度'],
'熱重分析':[['原重 (mg)','剩餘 (mg)'],[10,7],(a,b)=>a>0&&b>=0?'失重率 '+fmt((a-b)/a*100)+'%':'請檢查質量'],
'虎克定律':[['楊氏模數 (GPa)','微小拉伸應變 (%)'],[200,.05],(a,b)=>a>0&&b>=0?'線彈性範圍內 σ = '+fmt(a*b*10)+' MPa':'請檢查模數及應變'],
'熱膨脹係數':[['原長 (m)','αₗ (10⁻⁶/°C)','溫差 (°C)'],[10,12,40],(l,a,t)=>l>0?'長度變化 ΔL = '+fmt(l*a*t/1000)+' mm':'原長須為正'],
'熱應力':[['楊氏模數 (GPa)','αₗ (10⁻⁶/°C)','升溫 (°C，降溫填負值)'],[200,12,40],(e,a,t)=>e>0&&a>0?'完全受限時約 '+fmt(Math.abs(e*a*t/1000))+' MPa'+(t>0?' 壓應力':t<0?' 拉應力':''):'模數與膨脹係數須為正'],
'光子':[['真空波長 (nm)'],[550],l=>l>0?'E = '+fmt(1239.84/l)+' eV':'波長須為正'],
'司乃耳定律':[['n₁（入射側）','n₂（折射側）','入射角 (°)'],[1,1.33,45],(a,b,t)=>{if(!(a>=1&&b>=1&&t>=0&&t<90))return '折射率須 ≥ 1，角度介於 0° 與 90°';let k=a*Math.sin(t*Math.PI/180)/b;return k>1?'超過臨界角，發生全反射':'折射角 = '+fmt(Math.asin(k)*180/Math.PI)+'°'}],
'全反射':[['n₁（高折射率側）','n₂（低折射率側）'],[1.33,1],(a,b)=>a>b&&b>=1?'臨界角 = '+fmt(Math.asin(b/a)*180/Math.PI)+'°':'須 n₁ > n₂ ≥ 1 才有全反射'],
'反射率':[['n₁','n₂'],[1,1.5],(a,b)=>a>=1&&b>=1?'垂直入射 R = '+fmt(100*((b-a)/(b+a))**2)+'%':'折射率須 ≥ 1'],
'光吸收':[['吸收係數 β (mm⁻¹)','厚度 (mm)'],[.5,2],(b,x)=>b>=0&&x>=0?'剩餘強度 I/I₀ = '+fmt(100*Math.exp(-b*x))+'%（未計反射）':'數值不可為負']}
const loopTerms=['磁滯曲線','殘磁','矯頑力','飽和磁化量','軟磁材料','硬磁材料']
function hysteresis(n){if(!loopTerms.includes(n))return ''
let branch=(hc,d)=>{let p=[];for(let i=-60;i<=60;i++){let h=i/60;p.push((180+h*130).toFixed(1)+' '+(104-72*Math.tanh((h+d*hc)*(hc>.2?4.2:7))).toFixed(1))}return p}
let loop=(hc,c,w)=>'<path d="M'+branch(hc,1).join('L')+'L'+branch(hc,-1).reverse().join('L')+'Z" fill="'+c+'" fill-opacity=".07" stroke="'+c+'" stroke-width="'+w+'"/>'
let hard=n!=='軟磁材料',soft=n!=='硬磁材料',t=(x,y,s,c='#465674',a='start')=>'<text x="'+x+'" y="'+y+'" font-size="13" fill="'+c+'" text-anchor="'+a+'">'+s+'</text>'
return '<h3>看圖理解</h3><svg class="visual loop" viewBox="0 0 360 212" role="img" aria-label="磁滯曲線示意圖，硬磁寬、軟磁窄"><path d="M30 104H336M180 12V200" stroke="#9aa9c3"/>'+t(338,100,'H')+t(186,20,'B')+(hard?loop(.42,'#c2413b',2.6):'')+(soft?loop(.05,'#285ce3',2.2):'')+(hard?'<circle cx="180" cy="37" r="4.5" fill="#c2413b"/><circle cx="125.4" cy="104" r="4.5" fill="#c2413b"/>'+t(172,32,'殘磁 Bᵣ','#a5322d','end')+t(108,122,'矯頑力 −H꜀','#a5322d','end')+t(248,160,'硬磁：迴圈寬','#a5322d'):'')+(soft?t(248,180,'軟磁：迴圈窄','#285ce3'):'')+'</svg><p class="muted">示意圖，未按比例。迴圈面積代表每循環損失的能量。</p>'}
function calculator(n){if(!calc[n])return ''
let [labels,values]=calc[n];return '<h3>改個數字試試</h3><div class="box" id="calc">'+labels.map((v,i)=>'<label>'+v+'<input type="number" step="any" value="'+values[i]+'" oninput="compute()"></label>').join('')+'<output id="answer"></output></div>'}
function compute(){let v=[...$('calc').querySelectorAll('input')].map(i=>i.valueAsNumber),s=v.every(Number.isFinite)?calc[current][2](...v):'';$('answer').textContent=!s||/NaN|Infinity/.test(s)?'請輸入有效數字':s}
function restore(){let n;try{n=decodeURIComponent(location.hash.slice(1))}catch{}go(n,false)}
window.onpopstate=restore;window.onresize=draw;restore()
