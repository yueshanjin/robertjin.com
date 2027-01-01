import {cities} from './cities.js?atlas=1'
export const formats=['gp','trial','multi','explore']
export const conditions={day:['Day','sun'],rain:['Rain','rain'],sunset:['Sunset','sunset'],midnight:['Night','night']}
export const options={
  size:{5:'5 cars',20:'20 cars'},laps:{1:'1 lap',3:'3 laps',5:'5 laps'},
  difficulty:{easy:'Easy',medium:'Medium',hard:'Hard'},
  assist:{off:'Off',light:'Light',high:'High'},
  view:{chase:'Chase',cockpit:'Cockpit',onboard:'T-cam',bumper:'Bumper'},
  quality:{high:'High',auto:'Auto',low:'Low'}
}

// Start the right cover request while the vehicle and circuit lists load.
export function initialWeather(href,saved){
  let prior
  try{prior=JSON.parse(saved)?.weather}catch{}
  return [new URL(href).searchParams.get('weather'),prior].find(k=>Object.hasOwn(conditions,k))??'rain'
}

export function initialState(href,saved,lastCar,cars,tracks,lesson,manualAssist,touch=false){
  const url=new URL(href),q=url.searchParams
  const invitation=/^#race=([A-Z2-9]{8})$/i.exec(url.hash)?.[1].toUpperCase()
  let s
  try{s=JSON.parse(saved)}catch{}
  // The original menu saved Auto even if Graphics was never opened.
  // Keep legacy Low, explicit links, and every choice from the new menu.
  if(s?.quality==='auto'&&s.qualityVersion!==2)delete s.quality
  const known=(items,...ids)=>ids.find(id=>items.some(c=>c.id===id))||items[0].id
  const read=(key,values,fallback)=>[q.get(key),s?.[key]].find(k=>values.includes(k))??fallback
  const state={
    mode:invitation||q.has('race')?'multi':
      q.has('city')&&!q.has('mode')&&!q.has('circuit')?'explore':
      q.has('circuit')&&!q.has('mode')&&s?.mode==='explore'?'gp':read('mode',formats,'gp'),
    city:known(cities,q.get('city'),s?.city,'pittsburgh'),
    car:known(cars,q.get('car'),s?.car,lastCar,'rb19-oracle'),
    circuit:known(tracks,q.get('circuit'),s?.circuit,'spa'),
    weather:initialWeather(href,saved),
    quality:read('quality',Object.keys(options.quality),touch?'auto':'high')
  }
  for(const [key,defaultValue] of Object.entries({size:20,laps:3,view:'chase',difficulty:'hard',assist:'high'})){
    const candidate=q.get(key==='size'?'grid':key)??s?.[key]
    const value=Object.hasOwn(options[key],candidate)?candidate:defaultValue
    state[key]=typeof defaultValue==='number'?Number(value):value
  }
  // A skipped lesson on the original homepage can leave an older menu
  // snapshot at High. An explicit link or a later driver choice wins.
  if(lesson==='skipped'&&!Object.hasOwn(options.assist,q.get('assist'))){
    state.assist=Object.hasOwn(options.assist,manualAssist)?manualAssist:'off'
  }
  return {state,invitation}
}
export const circuitType=(s,t)=>s.mode==='explore'?'Free Drive':s.mode==='multi'?'Multiplayer':s.mode==='trial'?'Time Trial':t.open?'Rally Stage':'Grand Prix'

export function gameLink(state,track,origin,invitation){
  const {car,circuit,weather,view,difficulty,assist,mode,quality='high',laps,size}=state
  const url=new URL('/',origin)
  url.search=new URLSearchParams({fly:'',worldgp:'',circuit,car,weather,view,difficulty,assist,quality})
  if(quality==='low')url.searchParams.set('low','')
  if(mode==='explore'){
    url.searchParams.delete('circuit')
    url.searchParams.set('city',state.city)
  }
  if(mode==='gp'){
    url.searchParams.set('grid',size)
    url.searchParams.set('laps',track.open?1:laps)
  }
  if(mode==='multi'){
    url.searchParams.set('race','')
    if(invitation)url.hash='race='+invitation
  }
  return url.href
}
