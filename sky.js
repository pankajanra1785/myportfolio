// Artwork coordinates shared by both 1672 x 941 panoramas.
function metroPlane(file, className) {
  const plane = document.createElement('div')
  plane.className = className
  const source = new URL(file, import.meta.url).href
  const image = (parent, points) => {
    const layer = document.createElement('div')
    layer.className = 'metro-slice'
    layer.style.backgroundImage = 'url("' + source + '")'
    layer.style.clipPath = 'polygon(' + points.map(([x,y]) =>
      (100*x/1672) + '% ' + (100*y/941) + '%').join(',') + ')'
    parent.append(layer)
    return layer
  }
  const train = document.createElement('div')
  train.className = 'metro-train'
  plane.append(train)
  image(train, [[922,679],[980,665],[1090,643],[1198,624],[1330,601],
    [1450,581],[1508,570],[1544,570],[1563,575],[1575,586],[1582,609],
    [1585,643],[1510,647],[1200,678],[922,705]])
  // Replace the narrow strips under the overhead masts with adjacent carriage paint.
  for (const [x,y,w,h] of [[991,665,9,35],[1183,625,12,53]]) {
    const patch = image(train, [[x,y],[x+w,y-2],[x+w,y+h],[x,y+h]])
    patch.style.backgroundPosition = '0 0'
    patch.style.backgroundImage = 'none'
    const fill = document.createElement('div')
    fill.className = 'metro-slice'
    fill.style.backgroundImage = 'url("' + source + '")'
    fill.style.transform = 'translate(' + (100*w/1672) + '%,-0.2%)'
    patch.append(fill)
  }
  // Extend the last carriage toward the vanishing point as the cab leaves.
  const tail = train.cloneNode(true)
  tail.classList.add('metro-tail')
  train.before(tail)
  // Keep the original poles in front of the passing carriages.
  for (const [x,y,w] of [[991,650,5],[1184,608,7],[1599,538,11]]) {
    image(plane, [[x,y],[x+w,y],[x+w+2,710],[x+1,710]])
  }
  return plane
}

function mountSky() {
  const root = document.querySelector('.portfolio')
  if (!root) return requestAnimationFrame(mountSky)
  const sky = document.createElement('div')
  sky.className = 'city-sky'
  sky.setAttribute('aria-hidden','true')
  sky.innerHTML = '<div class="city-plane"><div class="moonlight"></div></div><div class="stardust"></div><div class="shade"></div>'
  const city = sky.querySelector('.city-plane')
  city.prepend(metroPlane('delhi.png','metro-art'))
  city.querySelector('.moonlight').append(metroPlane('night.png','metro-art'))
  const crossing = document.createElement('div')
  crossing.className = 'metro-art crossing'
  crossing.innerHTML = '<div class="lower-track"><div class="return-metro"></div></div>'
  city.append(crossing)
  root.prepend(sky)
  const stars = sky.querySelector('.stardust')
  for (let i=0;i<72;i++) {
    const star = document.createElement('i')
    star.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*62}%;transform:translateZ(${Math.random()*240-120}px);animation-delay:-${Math.random()*5}s`
    stars.append(star)
  }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let frame = 0
  function render() {
    frame = 0
    const y = Math.max(0,scrollY)/innerHeight
    // Both lines follow actual scroll distance, including expanded mobile cards.
    const travel = reduced.matches ? 0 : Math.max(0,scrollY) / 900
    sky.style.setProperty('--train-scale', 1 + travel * .32)
    sky.style.setProperty('--return-x', (-travel * 38 % 100) + '%')
    const t = Math.min(1, Math.max(0, (y - .58) / .72))
    const night = t*t*(3-2*t)
    const depth = reduced.matches ? 0 : Math.min(y,1)+.16*Math.sin(y)
    sky.style.setProperty('--night',night)
    sky.style.setProperty('--depth',depth)
    sky.style.setProperty('--veil',Math.min(1,y*1.3))
    root.style.setProperty('--peach',`color-mix(in srgb,#ffb080,#a9d9ff ${night*100}%)`)
  }
  function refresh() { if (!frame) frame=requestAnimationFrame(render) }
  addEventListener('scroll',refresh,{passive:true})
  addEventListener('resize',refresh)
  reduced.addEventListener('change',refresh)
  render()
}
mountSky()
