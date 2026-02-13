/**
 * San Valentín - Página interactiva
 * Vite + Vanilla JS + Tailwind.
 * Escenas: corazón → flor → al tocar flor: una carta por vez (10 mensajes).
 */
import './style.css'

// Frases para las cartas (una por toque a la flor)
const FRASES = [
  'Gracias por existir',
  'Sos mi persona favorita',
  'Te amo',
  'Mi lugar seguro sos vos',
  'Con vos todo es mejor',
  'Mi mejor casualidad',
  'Siempre vos',
  'Mi corazón es tuyo',
  'Mi compañera de vida',
  'Elegirte es fácil',
]

let audioIniciado = false
let indiceCarta = 0
let app, scene1, scene2, audio

// Música romántica (Mixkit - libre uso). Se inicia solo al tocar el corazón.
const MUSICA_URL = 'https://cdn.mixkit.co/music/preview/mixkit-we-wish-you-a-romantic-valence-439.mp3'

function crearCorazonesFlotantes() {
  const container = document.createElement('div')
  container.className = 'hearts-container fixed inset-0 pointer-events-none z-[1] overflow-hidden'

  const cantidad = 14
  for (let i = 0; i < cantidad; i++) {
    const heart = document.createElement('span')
    heart.className = 'heart-float'
    const left = Math.random() * 100
    const duration = 12 + Math.random() * 10
    const delay = Math.random() * 8
    const tx = (Math.random() - 0.5) * 150
    heart.style.cssText = `
      left: ${left}%;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
      font-size: ${1.25 + Math.random() * 1.5}rem;
      --tx: ${tx}px;
    `
    container.appendChild(heart)
  }
  return container
}

function svgCorazon() {
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill="#e91e63" stroke="#c2185b" stroke-width="2" d="M50 88 C20 60 5 40 5 25 C5 10 18 2 30 2 C40 2 50 12 50 12 C50 12 60 2 70 2 C82 2 95 10 95 25 C95 40 80 60 50 88 Z"/></svg>`
}

function svgFlecha() {
  return `<svg viewBox="0 0 120 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill="#6b1d3a"/></marker></defs><line x1="5" y1="20" x2="110" y2="20" stroke="#6b1d3a" stroke-width="4" stroke-linecap="round" marker-end="url(#arrowhead)"/></svg>`
}

function svgFlor() {
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="flower-sway"><g transform="translate(50,50)"><ellipse cx="0" cy="-22" rx="12" ry="18" fill="#ff85b8" transform="rotate(0)"/><ellipse cx="0" cy="-22" rx="12" ry="18" fill="#ff85b8" transform="rotate(60)"/><ellipse cx="0" cy="-22" rx="12" ry="18" fill="#ff85b8" transform="rotate(120)"/><ellipse cx="0" cy="-22" rx="12" ry="18" fill="#ff85b8" transform="rotate(180)"/><ellipse cx="0" cy="-22" rx="12" ry="18" fill="#ff85b8" transform="rotate(240)"/><ellipse cx="0" cy="-22" rx="12" ry="18" fill="#ff85b8" transform="rotate(300)"/><circle r="12" fill="#ffd54f" stroke="#ffb300" stroke-width="2"/></g></svg>`
}

function crearEscena1() {
  const section = document.createElement('section')
  section.className = 'scene scene-1'
  section.setAttribute('aria-label', 'Pantalla inicial')

  section.innerHTML = `
    <p class="prompt-toca pulse-soft">Tocá aquí</p>
    <div class="heart-arrow-wrap" role="button" tabindex="0" aria-label="Tocá el corazón">
      <div class="heart-main">
        ${svgCorazon()}
      </div>
      <div class="heart-arrow">
        ${svgFlecha()}
      </div>
    </div>
  `

  const wrap = section.querySelector('.heart-arrow-wrap')
  wrap.addEventListener('click', pasarAEscena2)
  wrap.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pasarAEscena2() } })
  return section
}

function pasarAEscena2() {
  if (!audioIniciado && audio) {
    audio.play().catch(() => {})
    audioIniciado = true
  }
  scene1.classList.add('hidden')
  scene2.classList.remove('hidden')
}

function crearEscena2() {
  const section = document.createElement('section')
  section.className = 'scene scene-2 hidden'
  section.setAttribute('aria-label', 'Mensaje de San Valentín')

  section.innerHTML = `
    <h1 class="title-valentin">
      Feliz San Valentín Camila ❤️
    </h1>
    <div class="flower-container" role="button" tabindex="0" aria-label="Tocá la flor">
      <div class="flower-enter">
        ${svgFlor()}
      </div>
    </div>
    <p class="prompt-flor pulse-soft">Tocá la flor</p>
  `

  const flowerWrap = section.querySelector('.flower-container')
  flowerWrap.addEventListener('click', mostrarUnaCarta)
  flowerWrap.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); mostrarUnaCarta() } })
  return section
}

/**
 * Genera N corazones con posición y tamaño aleatorios para decorar la carta.
 */
function crearCorazonesParaCarta(cantidad = 22) {
  const fragment = document.createDocumentFragment()
  const tamanios = [0.7, 0.85, 1, 1.1]
  for (let i = 0; i < cantidad; i++) {
    const span = document.createElement('span')
    span.className = 'card-heart-dot'
    span.setAttribute('aria-hidden', 'true')
    span.textContent = '❤'
    const top = 4 + Math.random() * 88
    const left = 2 + Math.random() * 92
    const rot = (Math.random() - 0.5) * 40
    const scale = tamanios[Math.floor(Math.random() * tamanios.length)]
    span.style.cssText = `top:${top}%;left:${left}%;transform:rotate(${rot}deg) scale(${scale});`
    fragment.appendChild(span)
  }
  return fragment
}

/**
 * Muestra una sola carta decorada con el siguiente mensaje.
 * Estilo: rosa claro, borde brillante, corazones dispersos, tipografía manuscrita.
 */
function mostrarUnaCarta() {
  const frase = FRASES[indiceCarta % FRASES.length]
  indiceCarta += 1

  const overlay = document.createElement('div')
  overlay.className = 'modal-overlay'
  overlay.setAttribute('aria-modal', 'true')
  overlay.setAttribute('role', 'dialog')
  overlay.setAttribute('aria-label', 'Carta')

  const card = document.createElement('div')
  card.className = 'modal-card card-paper'

  const heartsWrap = document.createElement('div')
  heartsWrap.className = 'card-hearts'
  heartsWrap.appendChild(crearCorazonesParaCarta(22))

  const messageWrap = document.createElement('div')
  messageWrap.className = 'card-message-wrap'
  const p = document.createElement('p')
  p.className = 'card-message'
  p.textContent = frase
  messageWrap.appendChild(p)

  const closeBtn = document.createElement('button')
  closeBtn.type = 'button'
  closeBtn.className = 'card-close'
  closeBtn.setAttribute('aria-label', 'Cerrar')
  closeBtn.textContent = '×'

  card.appendChild(heartsWrap)
  card.appendChild(messageWrap)
  card.appendChild(closeBtn)
  overlay.appendChild(card)

  function cerrar() {
    overlay.style.opacity = '0'
    overlay.style.transition = 'opacity 0.25s ease'
    setTimeout(() => overlay.remove(), 280)
  }

  closeBtn.addEventListener('click', cerrar)
  overlay.addEventListener('click', (e) => { if (e.target === overlay) cerrar() })
  overlay.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrar() })

  document.body.appendChild(overlay)
}

function init() {
  app = document.getElementById('app')
  if (!app) return

  app.appendChild(crearCorazonesFlotantes())
  app.appendChild(crearEscena1())
  app.appendChild(crearEscena2())

  scene1 = app.querySelector('.scene-1')
  scene2 = app.querySelector('.scene-2')

  audio = document.createElement('audio')
  audio.preload = 'auto'
  audio.loop = true
  audio.src = MUSICA_URL
  document.body.appendChild(audio)
}

init()
