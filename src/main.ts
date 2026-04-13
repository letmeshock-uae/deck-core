import { injectContent } from './content'
import { captureElement } from './capture'
import { ParticleSystem } from './particles'
import { createPanel }    from './panel'

const TOTAL_SLIDES = 27
let currentSlide = 0
let isTransitioning = false

function updateScale(contentLayer: HTMLElement) {
  const vw = window.innerWidth
  const vh = window.innerHeight
  const scaleX = vw / 1920
  const scaleY = vh / 1080
  const scale = Math.min(scaleX, scaleY)

  contentLayer.style.transform = `scale(${scale})`
  contentLayer.style.left = `${(vw - 1920 * scale) / 2}px`
  contentLayer.style.top = `${(vh - 1080 * scale) / 2}px`
}

function showSlide(index: number) {
  const slides = document.querySelectorAll('#content-layer .slide')
  slides.forEach((s, i) => {
    (s as HTMLElement).style.display = i === index ? 'block' : 'none'
  })
}

function updateCounter() {
  const el = document.getElementById('slide-counter')
  if (el) {
    const pad = String(currentSlide + 1).padStart(2, '0')
    el.textContent = `${pad} / ${String(TOTAL_SLIDES).padStart(2, '0')}`
  }
  const bar = document.getElementById('progress-bar')
  if (bar) {
    bar.style.width = `${((currentSlide + 1) / TOTAL_SLIDES) * 100}%`
  }
}

function createNav() {
  const counter = document.createElement('div')
  counter.id = 'slide-counter'
  counter.className = 'nav-counter'
  document.body.appendChild(counter)

  const bar = document.createElement('div')
  bar.id = 'progress-bar'
  bar.className = 'nav-progress'
  document.body.appendChild(bar)

  const controls = document.createElement('div')
  controls.className = 'nav-controls'
  controls.innerHTML = `
    <button id="btn-theme" title="Toggle theme">◐</button>
    <button id="btn-prev" title="Previous">↑</button>
    <button id="btn-next" title="Next">↓</button>
  `
  document.body.appendChild(controls)
}

async function bootstrap() {
  const root = document.getElementById('portfolio-root')!
  const content = document.getElementById('content-layer')!
  const glCanvas = document.getElementById('gl-canvas') as HTMLCanvasElement

  injectContent(content)
  await document.fonts.ready

  updateScale(content)
  showSlide(0)

  await new Promise(r => setTimeout(r, 200))

  const snapshot = await captureElement(root)
  root.classList.add('is-captured')
  glCanvas.style.pointerEvents = 'none'

  const particles = new ParticleSystem(glCanvas)
  await particles.init(snapshot)

  createPanel(particles)
  createNav()
  updateCounter()

  async function goToSlide(index: number) {
    if (index < 0 || index >= TOTAL_SLIDES || isTransitioning) return
    isTransitioning = true
    currentSlide = index

    root.classList.remove('is-captured')
    showSlide(currentSlide)
    updateScale(content)
    updateCounter()

    await new Promise(r => setTimeout(r, 150))

    const newSnapshot = await captureElement(root)
    root.classList.add('is-captured')
    await particles.rebuild(newSnapshot)

    isTransitioning = false
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === ' ') {
      e.preventDefault()
      goToSlide(currentSlide + 1)
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault()
      goToSlide(currentSlide - 1)
    } else if (e.key === 'Home') {
      e.preventDefault()
      goToSlide(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      goToSlide(TOTAL_SLIDES - 1)
    }
  })

  document.getElementById('btn-prev')?.addEventListener('click', () => goToSlide(currentSlide - 1))
  document.getElementById('btn-next')?.addEventListener('click', () => goToSlide(currentSlide + 1))
  document.getElementById('btn-theme')?.addEventListener('click', () => {
    const html = document.documentElement
    const cur = html.getAttribute('data-theme')
    html.setAttribute('data-theme', cur === 'light' ? 'dark' : 'light')
    goToSlide(currentSlide)
  })

  let resizeTimer = 0
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer)
    resizeTimer = window.setTimeout(async () => {
      updateScale(content)
      root.classList.remove('is-captured')
      await new Promise(r => setTimeout(r, 100))
      const newSnapshot = await captureElement(root)
      root.classList.add('is-captured')
      await particles.rebuild(newSnapshot)
    }, 300)
  })
}

bootstrap()
