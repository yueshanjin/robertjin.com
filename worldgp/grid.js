import {cities} from './cities.js?atlas=1'
import {initialWeather, initialState, gameLink, conditions, formats, options, circuitType} from './session.js?season=7'

const $=id=>document.getElementById(id)
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const hub=$('hub'),editor=$('editor'),detail=$('detail')
const production=location.hostname==='worldgp.robertjin.com'||location.hostname.endsWith('.github.io')
const game=production?'https://robertjin.com':location.origin
const pref='worldgp.v1'
const lessonKey='worldgp.driving.v1'
const assistKey='rj-track-assist'
let learnt=!!stored(lessonKey),teaching=false
function selectAssist(assist){
  if(!Object.hasOwn(options.assist,assist))return
  try{localStorage.setItem(assistKey,assist)}catch{}
  if(state)update({assist})
}
function dismissTutorial(result='seen'){
  const first=!learnt
  learnt=true
  $('training').hidden=true
  if(first||result==='completed')try{localStorage.setItem(lessonKey,result)}catch{}
  if(first&&result==='skipped')selectAssist('off')
}
function stored(key){
  try{return localStorage.getItem(key)}catch{return null}
}
async function load(url){
  const r=await fetch(url)
  if(!r.ok)throw Error('Missing '+url)
  return r.json()
}
function button(text,action,label){
  const b=document.createElement('button')
  b.type='button'
  b.textContent=text
  b.onclick=action
  if(label)b.setAttribute('aria-label',label)
  return b
}
const selected=(b,isSelected)=>b.setAttribute('aria-pressed',isSelected)
const distinct=a=>Array.from(new Set(a))
// Each city uses a full-width, lazy SVG plate. Keeping the three dense
// street layers in an image lets the browser reuse them while the pin and
// departure trace move independently at the display's native resolution.
function streetPlan(city,selectedCard){
  const plate=document.createElement('span')
  plate.className='street-plan'
  plate.setAttribute('aria-hidden','true')
  const img=new Image()
  img.alt=''
  img.loading=selectedCard===false?'lazy':'eager'
  img.decoding='async'
  img.src='streets/'+city.id+'.svg'
  const overlay=document.createElementNS('http://www.w3.org/2000/svg','svg')
  overlay.setAttribute('viewBox','0 0 3200 1800')
  if(selectedCard===undefined)overlay.setAttribute('preserveAspectRatio','xMidYMid slice')
  const trace=document.createElementNS(overlay.namespaceURI,'path')
  trace.setAttribute('d',city.routes[0])
  trace.setAttribute('pathLength','1')
  const pin=document.createElementNS(overlay.namespaceURI,'circle')
  pin.setAttribute('cx',city.start[0])
  pin.setAttribute('cy',city.start[1])
  pin.setAttribute('r',selectedCard===undefined?'86':'44')
  overlay.append(trace,pin)
  plate.append(img,overlay)
  return plate
}

function route(venue){
  if(venue.routes)return streetPlan(venue)
  const map=document.createElementNS('http://www.w3.org/2000/svg','svg')
  map.setAttribute('viewBox','0 0 200 130')
  map.setAttribute('aria-hidden','true')
  map.classList.add('path')
  const line=document.createElementNS(map.namespaceURI,'path')
  line.setAttribute('d',venue.path)
  map.append(line)
  const start=document.createElementNS(map.namespaceURI,'circle')
  const [x,y]=venue.path.slice(1).split('L')[0].split(' ')
  start.setAttribute('cx',x)
  start.setAttribute('cy',y)
  start.setAttribute('r','5.7')
  map.append(start)
  return map
}

let cars,tracks,chosen,state,track,mode,page,invitation,active
let panelReturn=null
const touch=matchMedia('(pointer: coarse)').matches
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)')
const cues=new WeakMap()
function cue(el,x=12){
  cues.get(el)?.cancel()
  if(reducedMotion.matches||!el.animate)return
  cues.set(el,el.animate([{opacity:.38,translate:x+'px 0'},{opacity:1,translate:'0 0'}],
    {duration:230,easing:'cubic-bezier(.2,.75,.25,1)'}))
}
const remember=()=>{
  try{localStorage.setItem(pref,JSON.stringify({...state,qualityVersion:2}))}catch{}
  // Keep a bookmarked setup in sync when the driver changes its car or course.
  const url=new URL(location.href)
  for(const [field,value] of Object.entries(state)){
    const key=field==='size'?'grid':field
    if(url.searchParams.has(key))url.searchParams.set(key,value)
  }
  if(mode==='explore'){
    url.searchParams.delete('circuit')
    url.searchParams.set('city',state.city)
    url.searchParams.set('mode',mode)
  }else if(url.searchParams.has('city')){
    url.searchParams.delete('city')
    url.searchParams.set('circuit',state.circuit)
  }
  if(url.href!==location.href)history.replaceState(history.state,'',url)
}
// The photograph follows conditions. The driver's circuit, city and car stay put.
const covers={day:'spielberg',rain:'gp',sunset:'monaco',midnight:'yas'}
let incoming
function presentWeather(weather){
  if(incoming?.dataset.weather===weather)return
  const wrap=$('panorama')
  if(wrap.lastElementChild?.dataset.weather===weather){
    incoming=null
    return
  }
  if(!wrap.firstElementChild)hub.dataset.weather=weather
  const img=new Image()
  incoming=img
  img.dataset.weather=weather
  img.alt=''
  img.fetchPriority='high'
  img.onload=()=>{
    if(incoming!==img)return
    incoming=null
    const previous=wrap.lastElementChild
    while(wrap.childElementCount>1)wrap.firstElementChild.remove()
    hub.dataset.weather=weather
    wrap.append(img)
    if(previous){
      const clear=()=>previous.remove()
      cue($('event'),weather==='day'?18:-18)
      if(reducedMotion.matches)clear()
      else{
        img.addEventListener('animationend',clear,{once:true})
        img.addEventListener('animationcancel',clear,{once:true})
      }
    }
  }
  img.onerror=()=>{
    if(incoming!==img)return
    incoming=null
    if(!wrap.firstElementChild&&weather!=='rain')presentWeather('rain')
  }
  img.src='art/'+covers[weather]+'.webp'+(weather==='rain'?'':'?v=2')
}

function update(changes={}){
  const lastMode=mode,lastTrack=track,lastCar=chosen
  Object.assign(state,changes)
  chosen=cars.find(c=>c.id===state.car)
  const explore=state.mode==='explore'
  track=explore?cities.find(c=>c.id===state.city):tracks.find(c=>c.id===state.circuit)
  if(chosen.key!=='f1'&&state.view==='onboard')state.view='cockpit'
  mode=state.mode
  if(!hub.hidden)presentWeather(state.weather)
  for(const b of document.querySelectorAll('[data-mode]'))selected(b,b.dataset.mode===mode)
  const online=mode==='multi',solo=mode==='trial',stage=track.open
  const field=online?'2–6 drivers':stage?'Timed stage':state.size+' cars'
  $('training').hidden=online||learnt
  $('kind').textContent=explore?'Open world':online?'Private room':solo?'Solo session':stage?'Point to point':'Single player'
  $('headline').textContent=circuitType(state,track)
  $('summary').textContent=explore?[track.name,conditions[state.weather][0],options.view[state.view]].join('   /   '):[
    online?invitation?'Invite · '+invitation:field:solo?stage?'One run':'Flying laps':field,
    !online&&!solo&&!stage&&state.laps+(state.laps===1?' lap':' laps'),
    online?'Host sets distance':!solo&&!stage?options.difficulty[state.difficulty]:options.view[state.view]
  ].filter(Boolean).join('   /   ')
  $('setupLabel').textContent=explore?'Drive setup':'Race setup'
  $('destination').textContent=explore?'City':'Circuit'
  $('map-source').hidden=!explore
  $('map-source').open=false
  $('launch').firstElementChild.textContent=explore?'Start driving':online?'Open lobby':solo?'Start session':stage?'Start stage':'Start race'
  $('car').textContent=chosen.name
  $('model').textContent=chosen.sub
  if(!hub.hidden&&(lastCar!==chosen||!$('carPic').hasAttribute('src')))$('carPic').src=chosen.photo
  $('track').textContent=track.name
  $('distance').textContent=explore?track.street:track.country+'   /   '+track.km.toFixed(3)+' km'
  if(!hub.hidden&&(lastTrack!==track||!$('map').firstChild))$('map').replaceChildren(route(track))
  if(lastMode&&lastMode!==mode)cue($('event'),formats.indexOf(mode)>formats.indexOf(lastMode)?16:-16)
  if(lastTrack&&lastTrack!==track)cue($('venue'))
  if(lastCar&&lastCar!==chosen)cue($('vehicle'))
  for(const b of $('weather').children)selected(b,b.value===state.weather)
  $('launch').disabled=false
  remember()
}

function closeEditor(){
  editor.close()
  detail.replaceChildren()
  $('previous').onclick=null
  page=null
  if(panelReturn?.isConnected)panelReturn.focus({preventScroll:true})
  panelReturn=null
}
function header(text,prev){
  if(detail.childElementCount)cue(detail)
  $('heading').textContent=text
  $('previous').hidden=!prev
  $('previous').onclick=prev||null
  detail.replaceChildren()
  detail.className=page
  detail.scrollTop=0
}
function back(){
  if(!$('previous').hidden)$('previous').click()
  else closeEditor()
}
function makeGrid(className){
  const box=document.createElement('div')
  box.className=className
  detail.append(box)
  return box
}
function focusCurrent(){
  const b=detail.querySelector('[aria-pressed=true]')||detail.querySelector('button')
  if(b){
    b.focus({preventScroll:true})
    b.scrollIntoView({block:'nearest',inline:'nearest'})
  }
}
function garage(make,line){
  const hasLine=make&&cars.some(c=>c.make===make&&c.line)
  header(line||make||'Garage',line?()=>garage(make):make?()=>garage():null)
  const trail=makeGrid('trail')
  const credits=document.createElement('a')
  credits.textContent='Model credits '+String.fromCharCode(8599)
  credits.href=game+'/credits.md'
  credits.target='_blank'
  credits.rel='noopener'
  if(make)trail.append(button('All brands',()=>garage()))
  if(line)trail.append(button(make,()=>garage(make)))
  const info=document.createElement('span')
  const stock=cars.filter(c=>(!make||c.make===make)&&(!line||c.line===line))
  info.textContent=make?stock.length+(stock.length===1?' car':' cars'):distinct(stock.map(c=>c.make)).length+' brands'
  const exhibit=button('Rail exhibit',async()=>{
    const resume=()=>garage(make,line)
    header('Transperth A-Series',resume)
    const box=makeGrid('exhibit')
    box.textContent='Loading gallery…'
    try{
      const {openRail}=await import('./rail/gallery.js')
      if(box.isConnected&&editor.open){
        box.replaceChildren()
        openRail(box,resume)
      }
    }catch{box.textContent='Gallery unavailable. Go back to try again.'}
  })
  exhibit.id='railEntry'
  trail.append(info,exhibit,credits)
  const search=makeGrid('garage-search')
  const query=document.createElement('input')
  query.type='search'
  query.spellcheck=false
  query.autocomplete='off'
  query.placeholder='Find any car, marque or class'
  query.setAttribute('aria-label','Search all cars')
  const count=document.createElement('output')
  count.setAttribute('aria-live','polite')
  search.append(query,count)
  const list=makeGrid('models')
  const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'')
  const byName=c=>fold([c.make,c.name,c.line,c.sub,c.category,c.id].join(' '))
  function results(){
    const terms=query.value.split(/\s+/).map(fold).filter(Boolean)
    const searching=terms.length>0,brands=!make&&!searching
    list.classList.toggle('brands',brands)
    $('heading').textContent=searching?'Search results':line||make||'Garage'
    trail.hidden=searching
    const available=searching?cars.filter(c=>{const name=byName(c);return terms.every(word=>name.includes(word))}):stock
    const done=new Set(),fragment=document.createDocumentFragment()
    count.textContent=searching?(available.length===1?'1 match':available.length+' matches'):cars.length+' cars'
    for(const c of available){
      const dir=searching?null:!make?c.make:!line&&hasLine&&c.line?c.line:null
      if(dir&&done.has(dir))continue
      if(dir)done.add(dir)
      const subset=dir?stock.filter(x=>!make?x.make===dir:x.line===dir):[c]
      const folder=!!dir
      const hot=subset.includes(chosen)
      const b=button('',()=>{
        if(folder)return make?garage(make,c.line):garage(c.make)
        update({car:c.id})
        closeEditor()
      })
      if(folder)b.dataset.folder=dir
      else b.dataset.car=c.id
      selected(b,hot)
      const img=new Image()
      img.alt=''
      img.loading=hot||brands?'eager':'lazy'
      img.decoding='async'
      img.onerror=()=>{img.remove()}
      img.src=brands?c.badge:(hot?chosen:c).photo
      const title=document.createElement('b'),sub=document.createElement('span')
      title.textContent=folder?dir:c.name
      sub.textContent=folder?(subset.length===1?'1 car':subset.length+' cars'):searching?c.make+' · '+c.sub:c.sub
      b.append(img,title,sub)
      if(folder&&!brands)b.insertAdjacentHTML('beforeend',icon('arrow'))
      if(!folder){
        const tag=document.createElement('small')
        tag.textContent=c.category
        b.append(tag)
      }
      fragment.append(b)
    }
    if(!available.length){
      const empty=document.createElement('p')
      empty.textContent='No matching cars. Try a shorter name.'
      fragment.append(empty)
    }
    list.replaceChildren(fragment)
  }
  query.oninput=()=>{results();detail.scrollTop=0}
  query.onkeydown=e=>{
    if(e.key==='Escape'&&query.value){
      e.preventDefault()
      query.value=''
      results()
    }else if(e.key==='ArrowDown'||e.key==='Enter'){
      e.preventDefault()
      list.querySelector('button')?.focus()
    }
  }
  results()
  const selectedCar=list.querySelector('[aria-pressed=true]')
  if(selectedCar){
    selectedCar.focus({preventScroll:true})
    if(selectedCar.offsetTop>detail.clientHeight*.78)selectedCar.scrollIntoView({block:'center'})
  }
}
function circuits(){
  const explore=mode==='explore'
  header(explore?'City streets':'Circuits')
  const grid=makeGrid(explore?'routes street-grid':'routes')
  for(const v of explore?cities:tracks){
    const b=button('',()=>{update(explore?{city:v.id}:{circuit:v.id});closeEditor()})
    b.dataset[explore?'city':'course']=v.id
    selected(b,v===track)
    if(explore)b.append(streetPlan(v,v===track))
    else{
      const img=new Image()
      img.src='circuits/'+v.id+'.webp'
      img.loading=v===track?'eager':'lazy'
      img.alt=''
      b.append(img,route(v))
    }
    const label=document.createElement('span'),title=document.createElement('b')
    title.textContent=v.name
    label.textContent=explore?v.street:v.country+'   /   '+v.km.toFixed(3)+' km'+(v.open?'   /   Stage':'')
    b.append(title,label)
    grid.append(b)
  }
  focusCurrent()
}
const setupHints={
  difficulty:{
    easy:'Adaptive steering · +35% braking',
    medium:'Adaptive steering · +16% braking',
    hard:'Manual steering and braking',
  },
  assist:{
    off:'',
    light:'Gentle guidance · later braking',
    high:'Line guidance · stronger braking',
  },
}
function setup(){
  header($('setupLabel').textContent)
  const content=makeGrid('fields')
  for(const [key,title] of Object.entries({size:'Grid',laps:'Distance',difficulty:'Difficulty',assist:'Circuit assist',view:'Camera',quality:'Graphics'})){
    if((key==='size'||key==='laps')&&(mode!=='gp'||track.open))continue
    const field=document.createElement('fieldset')
    const legend=document.createElement('legend')
    legend.textContent=title
    field.append(legend)
    let hint
    if(setupHints[key]){
      legend.className='setup-label'
      hint=document.createElement('span')
      hint.setAttribute('aria-live','polite')
      hint.textContent=setupHints[key][state[key]]
      legend.append(hint)
    }
    for(const [id,name] of Object.entries(options[key])){
      if(id==='onboard'&&chosen.key!=='f1')continue
      const b=button(name,()=>{
        if(key==='assist')selectAssist(id)
        else update({[key]:typeof state[key]==='number'?Number(id):id})
        if(hint)hint.textContent=setupHints[key][id]
        for(const cell of field.querySelectorAll('button'))selected(cell,cell===b)
      })
      b.dataset[key]=id
      selected(b,String(state[key])===id)
      field.append(b)
    }
    content.append(field)
  }
  const done=button('Done',closeEditor)
  done.className='done'
  content.append(done)
}
function controls(){
  header('Controls')
  const content=makeGrid('keys')
  const practice=button('Start driving tutorial',()=>{closeEditor();start(true)})
  practice.className='practice'
  const help=document.createElement('p')
  help.textContent='Practice at Spa in daylight with circuit assist on High. Your race setup stays saved.'
  content.append(practice,help)
  const items=matchMedia('(pointer:coarse)').matches
    ?[['Wheel','Steering and calibration'],['Tilt','Turn your phone left or right'],['Right half','Hold to accelerate in Tilt'],['Left half','Hold to brake in Tilt'],['↑','Accelerate'],['↓','Brake or reverse'],['Left stick','Steer'],['Rejoin','Return to the track'],['Camera','Change view'],['Vehicles','Switch car'],['Assist','Cycle Off / Light / High'],['Race','Set up a race']]
    :[['W / ↑','Accelerate'],['Space','Brake'],['S / ↓','Slow down or reverse'],['A D / ← →','Steer'],['R','Rejoin nearby'],['V','Camera views'],['M','Switch vehicle'],['L','Headlights'],['N','Weather'],['G','Race menu'],['P','Pause or resume solo driving'],['B','Parking brake'],['Y','Circuit assist · Off / Light / High'],['I','Driving controls'],['U','Multiplayer']]
  for(const [binding,text] of items){
    const k=document.createElement('kbd'),desc=document.createElement('span')
    k.textContent=binding
    desc.textContent=text
    content.append(k,desc)
  }
  const home=document.createElement('p')
  home.textContent='Select the top-left race badge to return to World GP.'
  content.append(home)
}
function openEditor(key){
  if(active||!state||hub.inert||editor.open)return
  page=key
  panelReturn=document.activeElement
  editor.showModal()
  if(key==='garage')garage(chosen.make,chosen.line)
  if(key==='circuits')circuits()
  if(key==='setup')setup()
  if(key==='controls')controls()
}
const curtain=$('loading')
function motion(phase){
  curtain.dataset.phase=phase
  // Only wait for the opaque screen, never for the repeating meter.
  const moving=$('shutter').getAnimations()
  return Promise.allSettled(moving.map(a=>a.finished))
}
function cover(scene){
  hub.inert=true
  curtain.classList.remove('stalled')
  curtain.dataset.scene=scene
  curtain.hidden=false
  return motion('in')
}
async function enter(){
  const s=active
  if(s.phase!=='loading')return
  clearTimeout(s.timeout)
  s.phase='ready'
  await s.covered
  if(s.phase!=='ready')return
  s.phase='revealing'
  s.frame.classList.add('live')
  $('cancel').disabled=true
  await motion('out')
  if(s.phase!=='revealing')return
  curtain.hidden=true
  $('loadingMap').replaceChildren()
  s.phase='driving'
  s.frame.inert=false
  s.frame.focus()
}
async function finish(car,lesson){
  const s=active
  if(!s||s.phase==='leaving'||s.phase==='revealing')return
  const home=s.phase==='driving'
  clearTimeout(s.timeout)
  s.phase='leaving'
  s.frame.inert=true
  if(home)await cover('home')
  else await s.covered
  s.frame.remove()
  hub.hidden=false
  if(teaching&&car)dismissTutorial(lesson)
  update(!teaching&&cars.some(c=>c.id===car)?{car}:{})
  $('retry').hidden=true
  $('loadingMap').replaceChildren()
  teaching=false
  $('cancel').disabled=true
  await motion('out')
  curtain.hidden=true
  hub.inert=false
  active=null
  $('launch').focus({preventScroll:true})
}
function failed(lost=false){
  const s=active
  if(!s||s.phase==='leaving'||s.phase==='failed')return
  clearTimeout(s.timeout)
  if(curtain.hidden||s.phase==='revealing')s.covered=cover('start')
  s.phase='failed'
  s.frame.remove()
  curtain.classList.add('stalled')
  $('loadingLabel').textContent=lost?'Graphics interrupted':'Session unavailable'
  $('loadingText').textContent=lost?'Restart this session with reduced graphics. Your saved settings will stay the same.':'Check your connection and WebGL support, then try again.'
  $('cancel').disabled=false
  $('retry').hidden=false
  $('retry').focus({preventScroll:true})
}
function start(training=false,retry=false){
  if(!state||editor.open)return
  if(retry?active?.phase!=='failed':active||hub.inert)return
  $('retry').hidden=true
  teaching=training
  const session=training?{...state,circuit:'spa',mode:'trial',difficulty:'easy',assist:'high',view:'chase',weather:'day'}:state
  const venue=training?tracks.find(t=>t.id==='spa'):track
  $('loadingMode').textContent=(training?'Driving tutorial':circuitType(session,venue))+'   /   '+conditions[session.weather][0]
  $('loadingLabel').textContent=venue.name
  $('loadingText').textContent='Preparing '+chosen.name+'…'
  const map=route(venue)
  if(!venue.routes){
    const lap=map.firstElementChild.cloneNode()
    lap.setAttribute('pathLength','1')
    lap.classList.add('lap')
    map.firstElementChild.after(lap)
  }
  $('loadingMap').replaceChildren(map)
  const f=document.createElement('iframe')
  f.inert=true
  f.title=session.mode==='explore'?'World GP Free Drive':'World GP race'
  f.allow='fullscreen; autoplay; clipboard-write; gamepad; accelerometer; gyroscope'
  const launchURL=new URL(gameLink(session,venue,game,session.mode==='multi'?invitation:''))
  if(training)launchURL.searchParams.set('tutorial','')
  // This retry is session-only. Keep the driver's saved graphics preference.
  if(retry){
    launchURL.searchParams.set('quality','low')
    launchURL.searchParams.set('low','')
  }
  f.src=launchURL.href
  active={frame:f,phase:'loading',covered:cover('start'),timeout:setTimeout(failed,110000)}
  const s=active
  if(touch)s.covered.then(()=>{
    if(active!==s||s.phase==='leaving')return
    hub.hidden=true
    incoming=null
    $('panorama').replaceChildren()
    $('carPic').removeAttribute('src')
    $('map').replaceChildren()
  })
  document.body.append(f)
  $('cancel').disabled=false
  $('cancel').focus({preventScroll:true})
}
window.addEventListener('message',e=>{
  if(!active||e.origin!==game||e.source!==active.frame.contentWindow||active.phase==='leaving')return
  switch(e.data?.type){
    case 'worldgp:ready':enter();break
    case 'worldgp:error':failed();break
    case 'worldgp:lost':failed(true);break
    case 'worldgp:assist':if(!teaching)selectAssist(e.data.assist);break
    case 'worldgp:home':finish(e.data.car,e.data.lesson);break
  }
})
// Preserve modified clicks and the real link target. A cancelled page
// navigation or a restored tab must never resume under the shutter.
document.querySelector('.tools a').onclick=async e=>{
  if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||reducedMotion.matches)return
  e.preventDefault()
  if(hub.inert)return
  const target=e.currentTarget.href
  await cover('site')
  const restore=()=>{
    clearTimeout(timer)
    window.removeEventListener('pageshow',restore)
    curtain.hidden=true
    hub.inert=false
  }
  const timer=setTimeout(restore,3000)
  window.addEventListener('pageshow',restore)
  location.assign(target)
}
$('cancel').onclick=()=>finish()
$('retry').onclick=()=>start(teaching,true)
$('launch').onclick=()=>start()
$('learn').onclick=()=>start(true)
$('skipIntro').onclick=()=>{dismissTutorial('skipped');$('launch').focus()}
$('dismiss').onclick=closeEditor
editor.oncancel=e=>{e.preventDefault();back()}
editor.onclick=e=>{if(e.target===editor)closeEditor()}
for(const b of document.querySelectorAll('[data-page]'))b.onclick=()=>openEditor(b.dataset.page)
for(const b of document.querySelectorAll('[data-mode]'))b.onclick=()=>{
  if(state)update({mode:b.dataset.mode})
}
if(!document.fullscreenEnabled)$('fullscreen').hidden=true
$('map-models').href=game+'/credits.md'
addEventListener('pointerdown',e=>{
  if($('map-source').open&&!$('map-source').contains(e.target))$('map-source').open=false
})
$('fullscreen').onclick=async()=>{
  if(document.fullscreenElement)await document.exitFullscreen()
  else await document.documentElement.requestFullscreen()
}
addEventListener('keydown',e=>{
  if(e.metaKey||e.altKey||e.ctrlKey||e.repeat||!state)return
  if(active){
    if(e.key==='Escape'&&!curtain.hidden)finish()
    return
  }
  if(hub.inert)return
  if(e.key==='Escape'&&$('map-source').open){
    $('map-source').open=false
    $('map-source').querySelector('summary').focus()
    return
  }
  if(editor.open){
    const cell=document.activeElement,grid=cell?.closest('.routes,.models')
    if(grid&&e.key.startsWith('Arrow')){
      const n=getComputedStyle(grid).gridTemplateColumns.split(' ').length
      const step={ArrowUp:-n,ArrowDown:n,ArrowLeft:-1,ArrowRight:1}[e.key]
      e.preventDefault()
      grid.children[Array.from(grid.children).indexOf(cell)+step]?.focus()
    }
    return
  }
  if(e.target===document.body&&e.key==='Enter'){e.preventDefault();start()}
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    const next=(formats.indexOf(mode)+(e.key==='ArrowRight'?1:-1)+formats.length)%formats.length
    update({mode:formats[next]})
    document.querySelector('[data-mode="'+mode+'"]').focus()
  }
  if(e.key.toLowerCase()==='m')openEditor('garage')
  if(e.key.toLowerCase()==='g')openEditor('setup')
})
async function boot(){
  const saved=stored(pref)
  presentWeather(initialWeather(location.href,saved))
  const [fleet,venues]=await Promise.all([load('fleet.json?v=38'),load('circuits/venues.json')])
  cars=fleet
  tracks=venues
  const data=initialState(location.href,saved,stored('rj-car-edition'),cars,tracks,stored(lessonKey),stored(assistKey),touch)
  state=data.state
  invitation=data.invitation
  for(const [id,[name,symbol]] of Object.entries(conditions)){
    const b=button('',()=>update({weather:id}),name)
    b.innerHTML=icon(symbol)+'<span>'+name+'</span>'
    b.value=id
    $('weather').append(b)
  }
  update()
}
boot().catch(e=>{
  console.error(e)
  $('summary').textContent='The grid could not load. Reload to retry.'
  $('launch').disabled=false
  $('launch').firstElementChild.textContent='Reload'
  $('launch').onclick=()=>location.reload()
})
