const $=id=>document.getElementById(id), {cats,rows,groups}=DATA
const icons={
 info:'M12 8v.1M12 12v5 M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
 search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 down:'M6 9l6 6 6-6',list:'M3 5h.2M3 12h.2M3 19h.2M8 5h13M8 12h13M8 19h13',
 share:'M8 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 0 1 6 0M8 11l8-5M8 13l8 5',
 ticket:'M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4zM15 5v2m0 4v2m0 4v2',
 scan:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6M9 9h6v6H9z',
 locate:'M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0M12 1v3m0 16v3M1 12h3m16 0h3',
 map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6-14v17',
 ext:'M14 3h7v7m0-7L10 14M11 5H4v15h15v-7',
 food:'M4 3v6q0 4 6 0V3M7 3v18M19 21V3q-5 2-5 10h5',
 bar:'M3 4h18l-9 10zM12 14v7m-5 0h10M7 8h10',
 cart:'M2 3h3l3 13h11l3-9H6M10 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0M20 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
 beauty:'M9 3q1 8 7 9-6 1-7 9-1-8-7-9 6-1 7-9M18 2v6m-3-3h6m-2 10v6m-3-3h6',
 health:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
 bag:'M4 8h16l1 13H3zM8 10V7a4 4 0 0 1 8 0v3',
 car:'M3 17v-6l3-7h12l3 7v6H3M3 11h18M5 17v3m14-3v3M7 14h1m8 0h1',
 bed:'M2 20V5m20 15v-7H2M5 13V8h5v5m2-5h7q3 0 3 5',
 store:'M3 10l2-7h14l2 7q-2 5-6 1-3 4-6 0-4 4-6-1M5 13v8h14v-8m-9 8v-6h4v6'}
function icon(n,s=19){return '<svg aria-hidden="true" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[n]+'"/></svg>'}
Object.assign(icons,{
 close:'M6 6l12 12M6 18 18 6',
 heart:'M12 21 3 12C-3 4 7 0 12 6 17 0 27 4 21 12Z',
 train:'M5 16V6Q5 3 12 3T19 6V16Q19 18 17 18H7Q5 18 5 16ZM5 11H19M8 15h.1M16 15h.1M8 18l-3 3m11-3 3 3',
 sort:'M8 5h13M8 11h10M8 17h7M3 3v18m-2-3 2 3 2-3',
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 dir:'M2 11 11 2Q12 1 13 2L22 11Q23 12 22 13L13 22Q12 23 11 22L2 13Q1 12 2 11ZM8 15v-4h8m-3-3 3 3-3 3',
 copy:'M9 8h12v13H9zM5 16H3V3h12v2',
 check:'M4 12l5 5L20 6'
})
function heart(){return icon('heart',20).replace('<path','<path class="heartpath"')}
document.querySelectorAll('i[data-i]').forEach(el=>el.innerHTML=el.dataset.i==='heart'?heart():icon(el.dataset.i,20))
const colors=['#d45217','#8747bf','#07815c','#cc3778','#017da3','#4660c6','#2e689f','#087a78','#67608a']
const symbols=['food','bar','cart','beauty','health','bag','car','bed','store']
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/\s/g,'').replace(/ぺいぺい/g,'paypay').replace(/らーめん|らぁめん/g,'拉麺').replace(/丁目|番地|[−―‐]/g,'-')
const shops=rows.map(([name,kana,addr,ids,t,src,pos,g,id])=>({name,addr,ids,t,src,pos,g,id,key:norm([name,kana,'山梨県甲府市'+addr,...ids.map(i=>cats[i]),['紙券 PayPay 両方対応 紙商品券','紙券 紙のみ 紙券のみ 紙商品券','PayPayのみ'][t]].join('|'))}))
const byId=new Map(shops.map(x=>[x.id,x]))
const categoryGroups=cats.map((_,i)=>{
 const counts=Array(groups.length).fill(0)
 for(const x of shops)if(x.ids.includes(i))counts[x.g]++
 return counts.indexOf(Math.max(...counts))
})
const quickCats=[[0,'飲食・喫茶'],[1,'居酒屋'],[22,'スーパー'],[14,'コンビニ'],[11,'ドラッグストア'],[3,'美容'],[21,'ガソリン']]
const station=[35.66691,138.56891],center=[35.66536,138.56864],mobile=matchMedia('(max-width:800px)')
const params=new URLSearchParams(location.search),q=$('q'),key='kofu5-saved',body=document.body
let cat=cats.indexOf(params.get('cat')),ticket=['paper','both','pay'].includes(params.get('ticket'))?params.get('ticket'):''
q.value=(params.get('q')||'').slice(0,150)
let area=false,onlySaved=false,order='station',gps=null,userDot,selected=null,filtered=[],shown=[],limit=0,queryTimer,toastTimer,groupItems=[],saving=false
let saved=new Set()
try{saved=new Set(JSON.parse(localStorage.getItem(key)||'[]').filter(id=>byId.has(id)))}catch{}
const count=n=>n.toLocaleString('ja-JP')
const geo=x=>x.pos.length>0
const badge=(g,size=21)=>'<span class="badge" style="--c:'+colors[g]+';--bg:'+colors[g]+'16">'+icon(symbols[g],size)+'</span>'
function toast(s){clearTimeout(toastTimer);$('toast').textContent=s;$('toast').hidden=false;toastTimer=setTimeout(()=>$('toast').hidden=true,3400)}
function dialog(html){$('detail').innerHTML=html;if(!$('modal').open)$('modal').showModal();$('modal').scrollTop=0}
function closeDialog(){$('modal').close()}
$('modal').onclick=e=>{if(e.target===$('modal')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog()}}
const map=L.map('map',{zoomControl:false,minZoom:10,maxZoom:19,zoomSnap:.5,zoomDelta:1,attributionControl:false,preferCanvas:true})
L.control.attribution({prefix:false}).addTo(map)
const street=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
 maxZoom:19,referrerPolicy:'strict-origin-when-cross-origin',updateWhenIdle:true,keepBuffer:2,
 attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>'
})
const standard=L.tileLayer('https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png',{
 maxZoom:19,maxNativeZoom:18,updateWhenIdle:true,
 attribution:'<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">出典：国土地理院（標準地図）</a>'
})
let tileErrors=0
street.on('loading',()=>tileErrors=0)
street.on('tileerror',()=>tileErrors++)
street.on('load',()=>{
 if(tileErrors>=3&&map.hasLayer(street)){
  street.remove()
  standard.addTo(map)
 }
})
standard.on('load',()=>{
 if(!standard.getContainer().querySelector('.leaflet-tile-loaded'))toast('背景地図を読み込めません。店舗一覧をご利用ください。')
})
street.addTo(map)
const layer=L.layerGroup().addTo(map)
const topSpace=()=>mobile.matches?$('head').offsetHeight+55:73
const bottomSpace=()=>selected&&!$('place').hidden&&mobile.matches?Math.max($('place').offsetHeight-$('sheet').offsetHeight,0)+20:40
function size(){document.documentElement.style.setProperty('--head',$('head').offsetHeight+'px');map.invalidateSize({pan:false})}
function focusMap(pos,z,animate=false){
 const delta=(topSpace()-bottomSpace())/2
 const p=map.project(pos,z).subtract([0,delta])
 map.setView(map.unproject(p,z),z,{animate})
}
function bounds(){
 const s=map.getSize(),top=Math.min(s.y/2,topSpace()),bottom=Math.max(top+1,s.y-22)
 return L.latLngBounds(map.containerPointToLatLng([0,top]),map.containerPointToLatLng([s.x,bottom]))
}
function currentCenter(){return bounds().getCenter()}
size();focusMap(center,17)
const formatDistance=d=>d<1000?Math.max(10,Math.round(d/10)*10)+' m':(d/1000).toFixed(1)+' km'
function paint(){
 layer.clearLayers()
 const zoom=map.getZoom(),view=map.getSize(),all=[],grid=new Map()
 const gap=zoom<14?74:zoom<16?62:zoom<17?53:zoom>=18?36:44
 // Merge nearby pins in screen space, keeping each marker tied to its actual location.
 for(const x of filtered){
  if(!geo(x))continue
  let p=map.latLngToContainerPoint(x.pos)
  if(p.x< -30||p.y< -30||p.x>view.x+30||p.y>view.y+30)continue
  const u=Math.floor(p.x/gap),v=Math.floor(p.y/gap)
  let group=null
  for(let j=u-1;j<=u+1&&!group;j++)for(let k=v-1;k<=v+1&&!group;k++){
   group=grid.get(j+','+k)?.find(b=>p.distanceTo(b.p)<gap)
  }
  if(group){group.items.push(x);continue}
  let b={p,items:[x]},id=u+','+v
  if(!grid.has(id))grid.set(id,[])
  grid.get(id).push(b);all.push(b)
 }
 const boxes=all.map(({p})=>[p.x-19,p.y-21,p.x+19,p.y+19])
 const named=[]
 for(const {items,p} of all){
  const a=items.find(x=>x===selected)||items[0],n=items.length,isChosen=items.includes(selected)
  const isSingle=n===1||isChosen,sz=isChosen?40:isSingle?31:n>=100?43:n>9?36:32
  const title=isSingle?a.name:n+'件のお店'
  const html=isSingle?icon(symbols[a.g],isChosen?22:17)+(saved.has(a.id)?'<span class="saved"></span>':''):String(n)
  const action=()=>{if(isSingle){showPlace(a);return}
   const b=L.latLngBounds(items.map(x=>x.pos))
   if(zoom>=19||b.getNorthEast().equals(b.getSouthWest())){groupItems=items;groupList()}
   else{hidePlace();focusMap(b.getCenter(),Math.min(19,zoom+1.5))}
  }
  const m=L.marker(a.pos,{icon:L.divIcon({className:'marker '+(isSingle?'single':'cluster')+(n>=10?' big':'')+(isChosen?' chosen':''),html,iconSize:[sz,sz],iconAnchor:[sz/2,sz/2+(isSingle?4:0)]}),title,keyboard:true,zIndexOffset:isChosen?5000:100,opacity:1}).addTo(layer)
  m.getElement().style.setProperty('--c',colors[a.g]);m.getElement().setAttribute('aria-label',title)
  m.on('click',action)
  if(isSingle&&zoom>=15&&!isChosen&&p.x>15&&p.x<view.x-15)named.push({a,p,action})
 }
 for(const {a,p,action} of named){
  if(p.y<topSpace()||p.y>view.y-32)continue
  const len=Math.min(118,Math.max(46,[...a.name].reduce((n,c)=>n+(c.charCodeAt(0)<128?8:14),10)))
  for(const left of [p.x+22,p.x-22-len]){
   const b=[left,p.y-11,left+len,p.y+11]
   if(left<4||b[2]>view.x-6||boxes.some(r=>b[0]<r[2]&&b[2]>r[0]&&b[1]<r[3]&&b[3]>r[1]))continue
   boxes.push(b)
   L.marker(a.pos,{keyboard:false,zIndexOffset:-100,icon:L.divIcon({className:'nameplate',html:esc(a.name),iconSize:[len,21],iconAnchor:[p.x-left,10]})}).on('click',action).addTo(layer)
   break
  }
 }
}
$('quick').addEventListener('wheel',e=>{
 if(e.deltaY&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){$('quick').scrollLeft+=e.deltaY;e.preventDefault()}
},{passive:false})
function updateQuick(){
 const quick=quickCats.some(([id])=>id===cat)
 const name=cat<0||quick?'カテゴリ':esc(cats[cat])
 $('quick').innerHTML='<button id="choose" aria-pressed="'+(cat>=0&&!quick)+'">'+icon('grid',17)+'<span>'+name+'</span>'+icon('down',14)+'</button>'+[...quickCats].sort((a,b)=>(b[0]===cat)-(a[0]===cat)).map(([id,label])=>{
 const g=categoryGroups[id]
 return '<button data-cat="'+id+'" aria-pressed="'+(cat===id)+'" style="--color:'+colors[g]+'">'+icon(symbols[g],18)+label+'</button>'
 }).join('')
 $('quick').scrollLeft=0
}
function choose(id){cat=id;closeDialog();updateQuick();apply(true)}
$('quick').onclick=e=>{let b=e.target.closest('button');if(!b)return;if(b.id==='choose')categoryDialog();else choose(cat===+b.dataset.cat?-1:+b.dataset.cat)}
function categoryDialog(){
 dialog('<h2>カテゴリを選ぶ</h2><input type="search" id="findCat" placeholder="カテゴリ名を検索" aria-label="カテゴリ名を検索"><div id="options"></div>')
 const options=[-1,...cats.keys()].map(i=>{
  let ss=i<0?shops:shops.filter(x=>x.ids.includes(i)),label=i<0?'すべてのカテゴリ':cats[i]
  return [norm(label),'<button class="choice" aria-pressed="'+(cat===i)+'" data-choice="'+i+'">'+(i<0?icon('grid',21):badge(categoryGroups[i],18))+esc(label)+'<small>'+count(ss.length)+'</small></button>']
 })
 function render(){$('options').innerHTML=options.filter(([name])=>name.includes(norm($('findCat').value))).map(x=>x[1]).join('')||'<p>該当するカテゴリはありません。</p>'}
 $('findCat').oninput=render;render()
 $('options').onclick=e=>{let b=e.target.closest('[data-choice]');if(b)choose(+b.dataset.choice)}
}
function urlFor(x,route=false){
 const to=x.src===4?x.pos.join(','):x.name+' 山梨県甲府市'+x.addr
 return 'https://www.google.com/maps/'+(route?'dir/?api=1&destination=':'search/?api=1&query=')+encodeURIComponent(to)
}
function distText(x,full=false){
 if(!geo(x)||order==='default'||!Number.isFinite(x.d))return ''
 return '<span class="distance">'+(full?{gps:'現在地から ',station:'甲府駅から ',map:'地図中心から '}[order]:'')+formatDistance(x.d)+'</span> · '
}
function saveButton(x){return '<button class="heart" data-save="'+x.id+'" aria-label="'+(saved.has(x.id)?'お気に入りから削除':'お気に入りに追加')+'" aria-pressed="'+saved.has(x.id)+'">'+heart()+'</button>'}
function chips(x,dir=false){
 return '<div class="pillbox">'+(x.t!==2?'<span class="pill">紙券</span>':'')+(x.t!==1?'<span class="pill pay">PayPay</span>':'')+([1,2,3].includes(x.src)?'<span class="approx">'+(geo(x)?'位置は概算':'一覧のみ')+'</span>':'')+(dir?'<a class="action dir" href="'+urlFor(x,true)+'" target="_blank" rel="noopener" aria-label="Google マップで経路を開く">'+icon('dir',16)+'経路</a>':'')+'</div>'
}
function card(x){
 return '<article class="row'+(x===selected?' active':'')+'" data-shop="'+x.id+'">'+badge(x.g)+'<div class="info"><button class="name">'+esc(x.name)+'</button><div class="meta">'+distText(x)+x.ids.map(i=>esc(cats[i])).join(' / ')+'</div><div class="address">'+esc(x.addr)+'</div>'+chips(x,true)+'</div>'+saveButton(x)+'</article>'
}
function showPlace(x){
 closeDialog();mode(false);selected=x
 $('place').innerHTML='<div class="top">'+badge(x.g)+'<span class="meta">'+x.ids.map(i=>esc(cats[i])).join(' / ')+'</span>'+saveButton(x)+'<button class="close" aria-label="店舗を閉じる">'+icon('close')+'</button></div><h2>'+esc(x.name)+'</h2><div class="address">'+icon('pin',16)+'<span>'+distText(x,true)+'甲府市'+esc(x.addr)+'</span></div>'+chips(x)+(!geo(x)?'<small>地図上の位置は未確認です。</small>':'')+'<div class="actions"><a class="action primary" href="'+urlFor(x,true)+'" target="_blank" rel="noopener">'+icon('dir')+'経路を検索</a><a class="action" href="'+urlFor(x)+'" target="_blank" rel="noopener">Google マップ '+icon('ext',15)+'</a></div>'
 $('place').hidden=false; $('map').style.setProperty('--attr',Math.max(0,bottomSpace()-20)+'px')
 $('place').querySelector('.close').onclick=()=>hidePlace()
 if(geo(x))focusMap(x.pos,Math.max(map.getZoom(),18))
 document.querySelectorAll('#results .row').forEach(el=>el.classList.toggle('active',+el.dataset.shop===x.id))
 paint()
}
function hidePlace(){
 if(!selected)return
 selected=null;$('place').hidden=true;$('place').innerHTML=''
 document.querySelector('.row.active')?.classList.remove('active');paint()
}
function groupList(){dialog('<h2>この周辺の'+groupItems.length+'件</h2>'+groupItems.map(card).join(''))}
function saveShop(x){
 let add=!saved.has(x.id);if(add)saved.add(x.id);else saved.delete(x.id)
 try{localStorage.setItem(key,JSON.stringify([...saved]))}catch{toast('このブラウザでは一時保存のみ使えます。');return}
 toast(add?'お気に入りに保存しました':'お気に入りから外しました')
}
document.addEventListener('click',e=>{
 const fav=e.target.closest('[data-save]')
 if(fav){
  let x=byId.get(+fav.dataset.save);saveShop(x)
  document.querySelectorAll('[data-save="'+x.id+'"]').forEach(el=>el.outerHTML=saveButton(x))
  if(onlySaved){closeDialog();apply(false)}else paint()
  return
 }
 if(e.target.closest('a'))return
 let row=e.target.closest('[data-shop]');if(row)showPlace(byId.get(+row.dataset.shop))
})
function more(){
 $('more')?.remove()
 $('results').insertAdjacentHTML('beforeend',shown.slice(limit,limit+32).map(card).join(''));limit+=32
 if(limit<shown.length){$('results').insertAdjacentHTML('beforeend','<button id="more">さらに表示（残り'+count(shown.length-limit)+'件）</button>');$('more').onclick=more}
}
function list(){
 shown=area?filtered.filter(x=>geo(x)&&bounds().contains(x.pos)):[...filtered]
 const ref=order==='gps'?gps:order==='map'?currentCenter():station
 for(const x of shown)x.d=geo(x)?map.distance(ref,x.pos):Infinity
 if(order!=='default')shown.sort((a,b)=>a.d-b.d)
 const n=shown.filter(geo).length
 $('count').innerHTML=(onlySaved?'保存済み ':area?'地図内 ':'')+count(shown.length)+' <small>件</small>'
 $('note').textContent=n===0&&shown.length?'位置未確認・一覧のみ':n<shown.length?'地図 '+count(n)+'件 ・ 一覧のみ '+(shown.length-n)+'件':'ピンの位置は目安です'
 $('sort').innerHTML=icon('sort',16)+({station:'甲府駅から',map:'地図の中心から',gps:'現在地から',default:'掲載順'}[order])+(order==='default'?'':'近い順')
 $('near').innerHTML=icon('locate',17)+(order==='gps'?'現在地を更新':'現在地から近い順')
 $('reset').hidden=!area&&!q.value&&!ticket&&cat<0&&!onlySaved
 $('results').innerHTML='';$('results').scrollTop=0;limit=0
 if(!shown.length){
 let empty=onlySaved&&!saved.size
 $('results').innerHTML='<div class="blank">'+icon(empty?'heart':'search',31)+'<h3>'+(empty?'お気に入りはまだありません':'該当するお店がありません')+'</h3>'+(empty?'お店のハートを押すと、この端末に保存できます。':'検索条件や地図の範囲を変えてみてください。')+'<button id="clearEmpty">すべてのお店に戻る</button></div>'
 $('clearEmpty').onclick=reset
 }else more()
}
function fit(items){
 let locations=items.filter(geo).map(x=>x.pos)
 if(!locations.length)return
 const b=L.latLngBounds(locations)
 if(b.getNorthEast().equals(b.getSouthWest()))focusMap(locations[0],17.5)
 else if(locations.length<=80||!locations.some(p=>bounds().contains(p))){
  map.fitBounds(b,{paddingTopLeft:[38,Math.min(map.getSize().y*.4,topSpace()+24)],paddingBottomRight:[46,58],maxZoom:17.5,animate:false})
 }
}
function apply(reframe=false){
 clearTimeout(queryTimer);queryTimer=null
 hidePlace()
 const words=q.value.trim().split(/\s+/).map(norm)
 filtered=shops.filter(x=>(!ticket||x.t===0||ticket==='paper'&&x.t===1||ticket==='pay'&&x.t===2)&&(cat<0||x.ids.includes(cat))&&(!onlySaved||saved.has(x.id))&&words.every(w=>/^(寿司|鮨|すし|寿し)$/.test(w)?/寿司|鮨|寿し|すし/.test(norm(x.name)):x.key.includes(w)))
 document.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===ticket))
 $('star').setAttribute('aria-pressed',onlySaved)
 $('area').setAttribute('aria-pressed',area);$('area').innerHTML=icon(area?'check':'scan',18)+(area?'地図内のみ ×':'地図内に絞る')
 const url=new URL(location.href);url.search=''
 if(q.value.trim())url.searchParams.set('q',q.value.trim())
 if(cat>=0)url.searchParams.set('cat',cats[cat])
 if(ticket)url.searchParams.set('ticket',ticket)
 history.replaceState(null,'',url)
 if(!area&&reframe)fit(filtered)
 paint();list()
 if(mobile.matches&&!area&&!shown.some(geo)&&!body.classList.contains('listing'))mode(true)
}
function mode(expand){
 body.classList.toggle('listing',expand)
 $('mode').innerHTML=icon(expand?'map':'list',17)+(expand?'地図':'一覧')
 $('mode').setAttribute('aria-expanded',expand)
 if(expand)hidePlace()
 size()
}
function reset(){
 q.value='';cat=-1;ticket='';area=onlySaved=false;order=gps?'gps':'station';updateQuick()
 focusMap(gps||center,gps?16.5:17);apply()
}
function locate(){
 if(saving)return
 function fail(){saving=false;dialog('<h2>現在地を取得できません</h2><p>位置情報の許可をご確認ください。地図を動かして、中心に近い順でも探せます。</p><button class="primary" id="centerSort">地図の中心から近い順</button>');$('centerSort').onclick=()=>{closeDialog();order='map';list()}}
 if(!navigator.geolocation)return fail()
 saving=true;toast('現在地を確認しています…')
 navigator.geolocation.getCurrentPosition(({coords:c})=>{
  saving=false;gps=L.latLng(c.latitude,c.longitude);order='gps';hidePlace()
  const local=map.distance(station,gps)<23000
  if(local){userDot?.remove();userDot=L.circleMarker(gps,{radius:9,color:'white',weight:3,fillColor:'#1878e6',fillOpacity:1}).addTo(map);focusMap(gps,16.5)}
  else{toggleArea(false);mode(true)}
  list();toast(local?'現在地からの直線距離で並べました':'甲府駅から離れているため、一覧で距離を表示します')
 },fail,{timeout:12000,maximumAge:60000})
}
function toggleArea(v){area=v;if(area&&order==='station')order='map';apply(false)}
$('area').onclick=()=>toggleArea(!area)
$('locate').onclick=$('near').onclick=locate
$('sort').onclick=()=>{
 dialog('<h2>並べ替え</h2>'+[['gps','現在地から近い順'],['map','地図の中心から近い順'],['station','甲府駅から近い順'],['default','公式一覧の掲載順']].map(([k,label])=>'<button class="choice" data-order="'+k+'" aria-pressed="'+(order===k)+'">'+label+(order===k?icon('check',18):'')+'</button>').join('')+'<p><small>距離は直線距離の目安です。現在地は端末内で距離計算に使い、共有リンクには含めません。</small></p>')
 document.querySelectorAll('[data-order]').forEach(b=>b.onclick=()=>{closeDialog();if(b.dataset.order==='gps')locate();else{order=b.dataset.order;list()}})
}
$('home').onclick=()=>{hidePlace();order='station';focusMap(station,17);list()}
$('plus').onclick=()=>map.zoomIn();$('minus').onclick=()=>map.zoomOut()
$('reset').onclick=reset
$('star').onclick=()=>{onlySaved=!onlySaved;if(onlySaved)area=false;apply(true);if(onlySaved)mode(true)}
document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{ticket=b.dataset.t;apply(true)})
q.oninput=()=>{clearTimeout(queryTimer);queryTimer=setTimeout(()=>{apply(true);if(mobile.matches&&q.value.trim()&&document.activeElement===q)mode(true)},200)}
$('search').onsubmit=e=>{e.preventDefault();q.blur();apply(true);if(mobile.matches)mode(true)}
$('mode').onclick=$('handle').onclick=()=>mode(!body.classList.contains('listing'))
document.querySelector('.bar').onclick=e=>{if(!e.target.closest('button')&&mobile.matches)mode(!body.classList.contains('listing'))}
let startY
$('sheet').addEventListener('touchstart',e=>startY=e.target.closest('#handle,.bar')?e.touches[0].clientY:null,{passive:true})
$('sheet').addEventListener('touchend',e=>{if(startY!==null&&Math.abs(e.changedTouches[0].clientY-startY)>24)mode(e.changedTouches[0].clientY<startY);startY=null})
map.on('moveend',()=>{paint();if(area||order==='map')list()})
map.on('click',()=>hidePlace())
window.addEventListener('resize',()=>{size();paint()})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('modal').open)hidePlace()})
$('about').onclick=()=>dialog('<h2>甲府商品券マップ</h2><p>第5弾「がんばろう甲府！プレミアム付き商品券」の非公式マップです。利用期間は2026年12月16日〜2027年4月30日です。</p><p>紙券・PayPayは両方使えるお店も含みます。「紙のみ」「PayPayのみ」は検索欄に入力できます。数字は付近の店舗数です。拡大すると店名が表示されます。</p><p><a href="https://kofu-premium.jp/5th/shop-list/" target="_blank" rel="noopener">公式店舗一覧</a>の2026年12月19日時点の3,192件を加工。自動更新されません。利用前に取扱状況をご確認ください。位置を確認できない54件は一覧に掲載しています。</p><p>位置や距離は目安です。経路と店舗検索はGoogle マップで開きます。目的地が正しいかご確認ください。お気に入りはこのブラウザに保存します。</p><small>背景地図は © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>。読み込めないときは<a href="https://maps.gsi.go.jp/development/ichiran.html">国土地理院の標準地図</a>を使用します。店舗位置の一部は同住所や<a href="https://nlftp.mlit.go.jp/isj/">国土交通省「街区レベル位置参照情報」</a>令和7年度 19_2025.csv から推定。Vivogueは城東1丁目で補正。FLASH山梨519・520は<a href="https://ev-charger.jp/area/">設置元の地図</a>に合わせ、519は富竹に表示しています。</small>')
$('share').onclick=()=>{
 if(queryTimer)apply()
 const url=location.href
 dialog('<h2>検索条件を共有</h2><p>キーワード・カテゴリ・券種を含むリンクです。現在地・表示範囲・お気に入りは含みません。</p><input id="url" readonly aria-label="共有URL"><button class="primary" id="copy">リンクをコピー</button><a class="action" style="background:#191923" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text='+encodeURIComponent('甲府のプレミアム付き商品券が使えるお店を地図で探せます。 #甲府市 #非公式')+'&amp;url='+encodeURIComponent(url)+'">Xの投稿画面を開く</a>')
 $('url').value=url;$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(url);$('copy').textContent='コピーしました'}catch{$('url').select();$('copy').textContent='リンクを選択しました'}}
}
updateQuick();mode(false);apply(!!location.search)
