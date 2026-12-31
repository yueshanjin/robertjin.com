// The exhibit ships photographs, never the source model or a WebGL scene.
const asset = file => new URL(file, import.meta.url).href
const views = [
  ['cover', '360° view', 'Two-car electric train', '1990s · Two-car electric set'],
  ['face', 'Front', 'Windscreen, headlights and coupler', 'Headlights & coupler'],
  ['cab', 'Cab', 'Driver’s desk with twin monitors and analogue gauges', 'Driver’s desk'],
  ['saloon', 'Saloon', 'Passenger seating and overhead hand straps', 'Passenger compartment'],
  ['doors', 'Doors', 'Double-leaf doors and fluted metal panels', 'Double-leaf entry'],
  ['wire', 'Roof gear', 'Pantograph and roof-mounted electrical equipment', 'Pantograph'],
  ['truck', 'Bogie', 'Wheelsets and suspension under the leading car', 'Wheelsets & suspension'],
  ['rear', 'Tail lamps', 'Rear cab with red marker lights', 'Rear markers']
]
const step = 10, frames = 360 / step
const wrap = n => ((n % frames) + frames) % frames
const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 5-7 7 7 7"/></svg>'
const model = 'https://sketchfab.com/3d-models/transperth-a-series-90s-electric-passenger-train-2be42ce40ccd4fc0bfcf1eee2fa0ce43'
const link = (url, name) => '<a rel="noopener noreferrer" target="_blank" href="' + url + '">' + name + '</a>'

export function openRail(container, back) {
  if (!document.querySelector('link[data-worldgp-rail]')) {
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = asset('gallery.css')
    link.dataset.worldgpRail = ''
    document.head.append(link)
  }

  const panel = document.createElement('section')
  panel.className = 'rail-gallery'
  panel.setAttribute('aria-label', 'Transperth A-Series rail exhibit')
  panel.innerHTML = `
    <div class="rail-screen">
      <div class="rail-stage">
        <div class="rail-lens" role="img"></div>
      </div>
      <div class="rail-info">
        <span><i></i> Perth, WA</span>
        <span></span>
      </div>
    </div>
    <div class="rail-controls">
      <button type="button" aria-label="Rotate left">${arrow}</button>
      <span class="rail-angle"></span>
      <button type="button" aria-label="Rotate right">${arrow}</button>
      <div class="rail-dial">
        <input type="range" aria-label="Viewing angle" min="0" max="350" step="10">
      </div>
      <span class="rail-hint">Drag to rotate</span>
    </div>
    <div class="rail-views" role="group" aria-label="Camera views">
      ${views.map(([, label, description], i) =>
        '<button type="button" title="' + description + '"><i style="--frame:' + (100*i/(views.length-1)) + '%"></i>' + label + '</button>'
      ).join('')}
    </div>
    <div class="rail-foot">
      <p>Model by ${link('https://sketchfab.com/Jotrain', 'Joshua G (JoTrain)')} · ${link(model, 'Sketchfab ↗')}</p>
      <details>
        <summary>Credits</summary>
        <p>${link(model, 'Transperth A-series 90s Electric Passenger Train')} by Joshua G (Jotrain) · ${link('https://www.jotrain.com.au/', 'www.jotrain.com.au')}.
        Sketchfab lists its ${link('https://sketchfab.com/licenses', 'Free Standard license')}.
        JoTrain’s notice inside the model specifies ${link('https://creativecommons.org/licenses/by/4.0/', 'CC BY 4.0')}.
        World GP rendered the model with studio lighting and added rails.</p>
      </details>
      <button type="button">${arrow} Garage</button>
    </div>`
  container.replaceChildren(panel)
  const find = selector => panel.querySelector(selector)
  const stage = find('.rail-stage'), lens = find('.rail-lens')
  const angle = find('.rail-angle'), dial = find('input')
  const info = find('.rail-info')
  const viewsBar = find('.rail-views')
  const choices = [...viewsBar.children]
  const [left, right] = panel.querySelectorAll('.rail-controls button')
  const credits = find('details')
  let frame = 2, detail = 0, drag = null, pending = 0, sequence = 0
  const updatePhoto = (index, target, immediate = false) => {
    const ticket = ++sequence
    const [key, , description, caption] = views[index]
    const spin = index === 0
    const active = spin && target !== 2 ? String(target).padStart(2, '0') : key
    const degrees = target * step
    detail = index
    frame = target
    dial.value = degrees
    dial.setAttribute('aria-valuetext', degrees + ' degrees' + (spin ? '' : ' · Resume 360° view'))
    angle.textContent = spin ? String(degrees).padStart(3, '0') + '°' : '360°'
    info.classList.toggle('rail-caption', !spin)
    info.lastElementChild.textContent = caption
    for (const [i, item] of choices.entries()) item.setAttribute('aria-pressed', i === index)
    lens.setAttribute('aria-label', description + (spin ? ' · ' + degrees + ' degrees' : ''))
    lens.dataset.view = active
    lens.classList.toggle('rail-detail', !spin)

    // A small contact sheet keeps every drag frame synchronous, even on a
    // slow connection. Request only the full-size view the user settles on.
    const position = spin ? (target % 6 * 20) + '% ' + (Math.floor(target / 6) * 20) + '%' : (100 * index / (views.length - 1)) + '% 50%'
    lens.style.backgroundPosition = position
    lens.replaceChildren()
    clearTimeout(pending)
    const show = () => {
      if (!panel.isConnected || ticket !== sequence) return
      const photo = new Image()
      photo.alt = ''
      photo.draggable = false
      photo.decoding = 'async'
      photo.onload = () => {
        if (panel.isConnected && ticket === sequence) lens.replaceChildren(photo)
      }
      photo.src = asset(active + '.webp')
    }
    if (immediate) show()
    else pending = setTimeout(show, 95)
  }

  const rotate = delta => updatePhoto(0, wrap(frame + delta))
  left.onclick = () => rotate(-1)
  right.onclick = () => rotate(1)
  dial.oninput = () => updatePhoto(0, Number(dial.value) / step)
  for (const [i, choice] of choices.entries()) choice.onclick = () => {
    updatePhoto(i, frame, true)
    if (stage.getBoundingClientRect().top < container.parentElement.getBoundingClientRect().top) {
      stage.scrollIntoView({block:'nearest'})
    }
  }
  panel.onkeydown = event => {
    if (event.ctrlKey || event.altKey || event.metaKey || credits.contains(event.target)) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      rotate(event.key === 'ArrowRight' ? 1 : -1)
    }
  }
  stage.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0) return
    stage.setPointerCapture(event.pointerId)
    drag = {id:event.pointerId, x:event.clientX, from:frame, stride:Math.max(12, stage.clientWidth / 23)}
    stage.classList.add('rail-hold')
    dial.focus({preventScroll:true})
  }
  stage.onpointermove = event => {
    if (drag?.id !== event.pointerId) return
    const steps = Math.round((drag.x - event.clientX) / drag.stride)
    const next = wrap(drag.from + steps)
    if (next !== frame || (detail && steps)) updatePhoto(0, next)
  }
  stage.onlostpointercapture = event => {
    if (drag?.id === event.pointerId) {
      drag = null
      stage.classList.remove('rail-hold')
    }
  }
  credits.ontoggle = () => {
    if (credits.open) credits.scrollIntoView({block:'nearest'})
  }
  find('.rail-foot button').onclick = back
  updatePhoto(0, frame, true)
  dial.focus({preventScroll:true})
}
