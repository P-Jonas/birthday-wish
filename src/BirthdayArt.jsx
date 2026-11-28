import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import birthdayGift from './assets/gift.webp'
import gardenGuests from './assets/garden-guests.webp'
import groupHug from './assets/garden-hug.webp'
import pinkieWave from './assets/pinkie-wave.webp'
import fluttershyWish from './assets/fluttershy-wish.webp'
import ScreenEffect from './ScreenEffect.jsx'

const png = import.meta.glob('./assets/pinkie-pie.png', { eager: true, query: '?url', import: 'default' })
const pinkiePie = png['./assets/pinkie-pie.png']

const confettiColors = ['#e9659b', '#edb946', '#72b9e4', '#f397b9', '#b394dc']
const sprinkles = [
  [5, 24, -30], [12, 47, 32], [3, 71, -22], [17, 15, 45], [18, 85, 68],
  [84, 21, 25], [94, 36, -55], [89, 62, 24], [95, 81, 58], [80, 90, -32],
]

const giftSparks = [[-96, -75], [-62, -105], [-25, -135], [25, -130], [67, -102], [98, -68]]

const gardenPonies = [
  { name: 'Twilight Sparkle', x: 25, y: 24, color: '#9864a9', line: 'First party rule. Make a really good wish!' },
  { name: 'Pinkie Pie', x: 50, y: 23, color: '#d5477c', line: 'I almost told you about the surprise. Twice!' },
  { name: 'Rainbow Dash', x: 74, y: 24, color: '#368fb2', line: 'Fastest gift delivery in Ponyville!' },
  { name: 'Applejack', x: 27, y: 72, color: '#ad622b', line: 'This one’s yours, sugarcube.' },
  { name: 'Fluttershy', x: 50, y: 71, color: '#9d7135', line: 'I put three candles on your cake. I hope you like it.' },
  { name: 'Rarity', x: 73, y: 71, color: '#7550a2', line: 'Rainbow Dash, did you bring your gift?', callsTo: 'Rainbow Dash' },
]

function ConfettiSprinkles({ placement }) {
  return (
    <div className={`confetti-sprinkles confetti-sprinkles--${placement}`} aria-hidden="true">
      {sprinkles.map(([left, top, angle], index) => (
        <span key={index} style={{ left: `${left}%`, top: `${top}%`, rotate: `${angle}deg`,
          backgroundColor: confettiColors[index % confettiColors.length] }} />
      ))}
    </div>
  )
}

export function Sparkle({ className = '' }) {
  return <span aria-hidden="true" className={`sparkle ${className}`} />
}

export function Backdrop() {
  return (
    <div className="party-backdrop" aria-hidden="true">
      <div className="icing-border" />
      <ConfettiSprinkles placement="backdrop" />
      <div className="balloon-cluster balloon-cluster--left">
        <div className="balloon balloon--blue" />
        <div className="balloon balloon--rose" />
        <Sparkle className="balloon-sparkle" />
      </div>
      <div className="balloon-cluster balloon-cluster--right">
        <div className="balloon balloon--butter" />
        <div className="balloon balloon--pink" />
        <Sparkle className="balloon-sparkle" />
      </div>
      <span className="backdrop-heart backdrop-heart--left">♡</span>
      <span className="backdrop-heart backdrop-heart--right">♡</span>
      <Sparkle className="backdrop-star backdrop-star--left" />
      <Sparkle className="backdrop-star backdrop-star--right" />
    </div>
  )
}

export function BalloonCrest() {
  return (
    <div className="gift-crest" aria-hidden="true">
      <span className="balloon-mark balloon-mark--left" />
      <span className="balloon-mark balloon-mark--middle" />
      <span className="balloon-mark balloon-mark--right" />
    </div>
  )
}

function GardenStage({ kind, sceneRef, children }) {
  return (
    <div ref={sceneRef} className={`party-illustration party-illustration--${kind}`}>
      <ConfettiSprinkles placement="art" />
      {children}
    </div>
  )
}

export function GiftScene({ sender, opening, onOpen, onOpened }) {
  return (
    <div className={`party-illustration party-illustration--gift${opening ? ' is-opening' : ''}`}>
      <button className="party-present" type="button" aria-label="Open the wrapped gift" onClick={onOpen} disabled={opening}>
        <img className="gift-box-base" src={birthdayGift} alt="" draggable="false" />
        <img className="gift-box-lid" src={birthdayGift} alt="" draggable="false"
          onAnimationEnd={(event) => { if (event.animationName === 'gift-lid-lifts') onOpened() }} />
        {sender && <span className="party-present-tag">From {sender}</span>}
        {opening && (
          <span className="gift-stars" aria-hidden="true">
            {giftSparks.map(([x, y], i) => <span key={i} style={{ '--star-x': `${x}px`, '--star-y': `${y}px`, '--star-delay': `${i % 3 * 36}ms` }} />)}
          </span>
        )}
      </button>
    </div>
  )
}

function PinkiePortrait({ label, onLoad }) {
  return (
    <span className="pinkie-sprite" role={label ? 'img' : undefined} aria-label={label}>
      <img src={pinkieWave} alt="" draggable="false" onLoad={onLoad} onError={onLoad} />
    </span>
  )
}

function playHop(pony) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  pony.getAnimations().find((animation) => animation.id === 'pony-hop')?.cancel()
  const hop = pony.animate([
    { transform: 'translateY(0) rotate(0)' },
    { transform: 'translateY(-9px) rotate(-2deg)', offset: 0.34 },
    { transform: 'translateY(2px) rotate(1deg)', offset: 0.73 },
    { transform: 'translateY(0) rotate(0)' },
  ], { duration: 460, easing: 'ease-out' })
  hop.id = 'pony-hop'
}

function hopOnTap(event) {
  playHop(event.currentTarget)
}

export function WelcomePinkie() {
  const [saidHello, setSaidHello] = useState(false)

  return (
    <aside className="welcome-pinkie" aria-label="Pinkie Pie on the side of the screen">
      <button className="welcome-pinkie-tap pony-tap" type="button" aria-label="Talk to Pinkie Pie"
        onClick={(event) => { hopOnTap(event); setSaidHello(true) }}>
        <PinkiePortrait label="Pinkie Pie smiling" />
      </button>
      <p className="welcome-pinkie-speech speech-balloon" aria-live="polite">
        <span key={saidHello} className="pony-line">{saidHello ? 'PJ sent this for you!' : 'HEHE'}</span>
      </p>
    </aside>
  )
}

export function GardenGreeting({ name, reduceMotion, onReveal }) {
  const guests = useRef(null)
  const [pinkieReady, setPinkieReady] = useState(false)
  const [guestsReady, setGuestsReady] = useState(false)
  const [introFinished, setIntroFinished] = useState(false)
  const [customFailed, setCustomFailed] = useState(false)
  const [dialogue, setDialogue] = useState(null)
  const nextPony = dialogue?.pony.callsTo
    ? gardenPonies.find((pony) => pony.name === dialogue.pony.callsTo)
    : null
  const customImage = pinkiePie && !customFailed
  const celebrating = Boolean(reduceMotion || (introFinished && guestsReady))

  useEffect(() => {
    if (reduceMotion || !pinkieReady) return
    const timer = window.setTimeout(() => setIntroFinished(true), 1950)
    return () => window.clearTimeout(timer)
  }, [pinkieReady, reduceMotion])

  useEffect(() => {
    if (celebrating) onReveal(true)
  }, [celebrating, onReveal])

  function talkTo(pony) {
    playHop(guests.current)
    setDialogue((previous) => ({ pony, take: (previous?.take ?? 0) + 1 }))
  }

  return (
    <GardenStage kind="greeting">
      <div className={`garden-intro${celebrating ? ' garden-intro--finished' : ''}`} aria-hidden={celebrating}>
        <button className={`pinkie-figure pony-tap${pinkieReady ? ' is-playing' : ''}`} type="button"
          aria-label="Make Pinkie Pie hop" onClick={hopOnTap} disabled={!pinkieReady || celebrating}>
          {customImage ? (
            <img className="pinkie-custom" src={pinkiePie} alt="" onLoad={() => setPinkieReady(true)}
              onError={() => setCustomFailed(true)} />
          ) : (
            <PinkiePortrait onLoad={() => setPinkieReady(true)} />
          )}
        </button>
      </div>
      <div className={dialogue ? 'sr-only' : `pinkie-greeting speech-balloon${pinkieReady || celebrating ? ' pinkie-greeting--visible' : ''}`}>
        <h1 tabIndex={-1}>Happy birthday{name && `, ${name}`}!</h1>
        {celebrating && !dialogue && <p className="garden-talk-invite">Go on, tap a pony!</p>}
      </div>
      <div className={`garden-guests${celebrating ? ' garden-guests--visible' : ''}`} aria-hidden={!celebrating}>
        <img ref={guests} src={gardenGuests} alt="The Mane Six at the garden party, with Fluttershy holding a birthday cake and the others holding presents"
          onLoad={() => setGuestsReady(true)} onError={() => setGuestsReady(true)} />
        {celebrating && gardenPonies.map((pony) => (
          <button className={`garden-pony-tap pony-tap${nextPony === pony ? ' garden-pony-tap--called' : ''}`}
            type="button" key={pony.name}
            aria-label={`Talk to ${pony.name}`} aria-pressed={dialogue?.pony === pony}
            style={{ left: `${pony.x}%`, top: `${pony.y}%` }} onClick={() => talkTo(pony)} />
        ))}
        {nextPony && !reduceMotion && (
          <span key={`handoff-${dialogue.take}`} className="pony-handoff" aria-hidden="true" style={{
            '--handoff-x': `${nextPony.x - dialogue.pony.x}%`,
            '--handoff-y': `${nextPony.y - dialogue.pony.y}%`,
          }}>
            <span className="sparkle pony-handoff-star" style={{ left: `${dialogue.pony.x}%`, top: `${dialogue.pony.y}%` }} />
          </span>
        )}
        {dialogue && (
          <span key={dialogue.take} className="pony-reaction" aria-hidden="true"
            style={{ left: `${dialogue.pony.x}%`, top: `${dialogue.pony.y}%`, color: dialogue.pony.color }}>
            <i /><i /><i />
          </span>
        )}
      </div>
      {dialogue && (
        <div key={dialogue.take} className="garden-dialogue speech-balloon" aria-hidden="true"
          style={{ '--speaker-x': `${dialogue.pony.x}%`, '--speaker-ink': dialogue.pony.color }}>
          <strong>{dialogue.pony.name}</strong>
          <p>{dialogue.pony.line}</p>
        </div>
      )}
      <p className="sr-only" role="status">
        {dialogue && `${dialogue.pony.name}: ${dialogue.pony.line}`}
        {nextPony && ` Tap ${nextPony.name} to hear the reply.`}
      </p>
      {celebrating && !reduceMotion && <ScreenEffect kind="confetti" />}
    </GardenStage>
  )
}

export function GroupHug({ name, hugs, reduceMotion, sceneRef, onHug }) {
  const [ready, setReady] = useState(false)
  const hugged = ready && hugs > 0

  return (
    <GardenStage kind="hug" sceneRef={sceneRef}>
      <p className="hug-pony-speech speech-balloon" aria-live="polite">
        <span key={hugs} className="pony-line">{hugged ? 'Got you!' : `Come here${name ? `, ${name}` : ''}!`}</span>
      </p>
      <div key={hugs} className={`group-hug${hugged ? ' is-hugging' : ''}`} role="img"
        aria-label={hugged ? 'All six ponies lean in for a hug while Fluttershy and Rarity blow kisses' : 'All six ponies ready for a group hug'}>
        <div className="group-hug-sprite">
          <img src={groupHug} alt="" draggable="false" onLoad={() => setReady(true)} />
        </div>
        {hugged && !reduceMotion && (
          <div className="flying-kisses" aria-hidden="true">
            <span className="flying-kiss flying-kiss--fluttershy">♥</span>
            <span className="flying-kiss flying-kiss--rarity">♥</span>
            <span className="flying-kiss flying-kiss--fluttershy flying-kiss--echo">♥</span>
            <span className="flying-kiss flying-kiss--rarity flying-kiss--echo">♥</span>
          </div>
        )}
      </div>
      <button type="button" className="group-hug-tap pony-tap" aria-label="Hug the ponies" onClick={onHug} />
      {hugged && !reduceMotion && <ScreenEffect kind="hug" key={hugs} />}
    </GardenStage>
  )
}

export function LetterDelivery({ sender, onOpen }) {
  return (
    <div className="letter-wish letter-wish--visible letter-delivery">
      <button type="button" className="letter-wish-pony pony-tap" aria-label="Open your letter with Fluttershy" onClick={onOpen}>
        <span className="letter-wish-speech speech-balloon">{sender ? `A letter from ${sender}, just for you.` : 'A letter, just for you.'}</span>
        <img src={fluttershyWish} alt="Fluttershy" draggable="false" />
      </button>
    </div>
  )
}

export function LetterWish({ onContinue }) {
  const marker = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= 0.55), { threshold: 0.55 })
    observer.observe(marker.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!visible) return
    function advanceOnTap() {
      if (!window.getSelection()?.toString()) onContinue()
    }
    document.addEventListener('click', advanceOnTap)
    return () => document.removeEventListener('click', advanceOnTap)
  }, [visible, onContinue])

  return (
    <div ref={marker} className={`letter-wish${visible ? ' letter-wish--visible' : ''}`}>
      <button type="button" className="letter-wish-pony pony-tap" disabled={!visible}>
        <span className="letter-wish-speech speech-balloon">Time to make a wish</span>
        <img src={fluttershyWish} alt="Fluttershy" draggable="false" />
      </button>
    </div>
  )
}

export function WishWhisper() {
  return (
    <aside className="wish-whisper" aria-label="Pinkie Pie’s whisper">
      <span className="wish-whisper-pony"><PinkiePortrait /></span>
      <p className="wish-whisper-speech speech-balloon">I saw where your wish went!</p>
    </aside>
  )
}

function WishFlight({ origin }) {
  const skyX = Math.min(window.innerWidth - 26, origin.x + Math.min(126, window.innerWidth * 0.25))
  const skyY = Math.max(40, window.innerHeight * 0.085)

  return (
    <span className="wish-flight" aria-hidden="true" style={{
      '--wish-x': `${origin.x}px`, '--wish-y': `${origin.y}px`,
      '--wish-dx': `${skyX - origin.x}px`, '--wish-dy': `${skyY - origin.y}px`,
    }}>
      <span className="wish-flight-curl"><i /><i /></span>
      <span className="wish-star-traveller">
        <span className="wish-star-trail"><i /><i /><i /></span>
        <Sparkle className="wish-flight-star" />
      </span>
    </span>
  )
}

export function CandleRevealTap({ origin, onReveal }) {
  const button = useRef(null)
  useEffect(() => { button.current?.focus({ preventScroll: true }) }, [])
  return createPortal(
    <button ref={button} type="button" className="candle-tap-surface candle-reveal-tap"
      aria-label="Reveal Pinkie Pie" onClick={onReveal}>
      <WishFlight origin={origin} />
    </button>,
    document.body,
  )
}

export function CandleSurprise({ name, reduceMotion, onContinue }) {
  const dialog = useRef(null)
  const advanceButton = useRef(null)
  const [showLastLine, setShowLastLine] = useState(false)

  useEffect(() => {
    const element = dialog.current
    element.showModal()
    advanceButton.current?.focus({ preventScroll: true })
    return () => element.close()
  }, [])

  function advance() {
    if (!showLastLine) {
      setShowLastLine(true)
      return
    }
    dialog.current.close()
    onContinue()
  }

  return createPortal(
    <dialog ref={dialog} className="candle-surprise" aria-labelledby="candle-pinkie-speech"
      onCancel={(event) => { event.preventDefault(); advance() }}>
      {!reduceMotion && <ScreenEffect kind="magic" insideDialog />}
      <div className="candle-surprise-art">
        <div className="candle-pinkie">
          <div className={`candle-pinkie-pose${showLastLine ? ' candle-pinkie-pose--perk' : ''}`}>
            <PinkiePortrait label="Pinkie Pie waving proudly" />
          </div>
        </div>
        <p className="candle-pinkie-speech speech-balloon" id="candle-pinkie-speech" aria-live="polite" aria-atomic="true">
          <span key={showLastLine} className="pony-line">
            {showLastLine ? 'Oh! One Last Thing...' : `I’m so proud of you${name ? `, ${name}` : ''}!`}
          </span>
        </p>
      </div>
      <button ref={advanceButton} type="button" className="candle-tap-surface candle-advance"
        aria-label={showLastLine ? 'Open the final birthday surprise' : 'Show Pinkie Pie’s next line'} onClick={advance} />
    </dialog>,
    document.body,
  )
}

export function Envelope({ open, onOpen }) {
  const contents = (
    <>
      <span className="envelope-back" />
      <span className="envelope-flap" />
      <span className="envelope-note">♥</span>
      <span className="envelope-pocket" />
      <span className="envelope-seal">♥</span>
    </>
  )

  return (
    <div className={`envelope-scene${open ? ' envelope-scene--open' : ''}`}>
      <Sparkle className="envelope-star envelope-star--left" />
      <Sparkle className="envelope-star envelope-star--right" />
      <span className="envelope-heart envelope-heart--left" aria-hidden="true">♡</span>
      <span className="envelope-heart envelope-heart--right" aria-hidden="true">♡</span>
      <button type="button" className="envelope" onClick={onOpen} disabled={open}
        aria-label="Open your birthday letter" aria-expanded={open}>
        <span aria-hidden="true">{contents}</span>
      </button>
    </div>
  )
}

export function Cake({ lit, onBlowOut }) {
  return (
    <div className="cake-scene">
      <Sparkle className="cake-star cake-star--left" />
      <Sparkle className="cake-star cake-star--right" />
      <div className="cake" aria-hidden="true">
        <div className="cake-stand" />
        <div className="cake-plate" />
        <div className="cake-base">
          <div className="cake-hearts"><span>♥</span><span>♥</span><span>♥</span><span>♥</span><span>♥</span></div>
        </div>
        <div className="cake-icing">
          <span /><span /><span /><span /><span />
        </div>
        <div className="cake-top" />
        <div className="cake-pearls" />
      </div>
      <div className="candle-row" role="group" aria-label="Birthday candles">
        {lit.map((isLit, index) => (
          <button type="button" key={index} className={`candle${isLit ? '' : ' candle--out'}`}
            aria-label={isLit ? `Blow out candle ${index + 1}` : `Candle ${index + 1} is out`}
            aria-disabled={!isLit} onClick={(event) => {
              if (!isLit) return
              const wick = event.currentTarget.querySelector('.candle-wick').getBoundingClientRect()
              onBlowOut(index, { x: wick.left + wick.width / 2, y: wick.top })
            }}>
            <span className="candle-flame" aria-hidden="true" />
            <span className="candle-wick" aria-hidden="true" />
            <span className="candle-stick" aria-hidden="true" />
            {!isLit && <span className="candle-smoke" aria-hidden="true"><i /><i /><i /></span>}
          </button>
        ))}
      </div>
    </div>
  )
}
