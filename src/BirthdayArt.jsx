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

export function GiftScene() {
  return (
    <GardenStage kind="gift">
      <img className="party-present" src={birthdayGift} alt="" />
    </GardenStage>
  )
}

function PinkiePortrait({ label, onLoad }) {
  return (
    <span className="pinkie-sprite" role={label ? 'img' : undefined} aria-label={label}>
      <img src={pinkieWave} alt="" draggable="false" onLoad={onLoad} onError={onLoad} />
    </span>
  )
}

function hopOnTap(event) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const pony = event.currentTarget
  pony.getAnimations().find((animation) => animation.id === 'pony-hop')?.cancel()
  const hop = pony.animate([
    { transform: 'translateY(0) rotate(0)' },
    { transform: 'translateY(-9px) rotate(-2deg)', offset: 0.34 },
    { transform: 'translateY(2px) rotate(1deg)', offset: 0.73 },
    { transform: 'translateY(0) rotate(0)' },
  ], { duration: 460, easing: 'ease-out' })
  hop.id = 'pony-hop'
}

export function WelcomePinkie() {
  return (
    <aside className="welcome-pinkie" aria-label="Pinkie Pie on the side of the screen">
      <button className="welcome-pinkie-tap pony-tap" type="button" aria-label="Make Pinkie Pie hop" onClick={hopOnTap}>
        <PinkiePortrait label="Pinkie Pie smiling" />
      </button>
      <p className="welcome-pinkie-speech speech-balloon">HEHE</p>
    </aside>
  )
}

export function GardenGreeting({ name, reduceMotion, onReveal }) {
  const [pinkieReady, setPinkieReady] = useState(false)
  const [guestsReady, setGuestsReady] = useState(false)
  const [introFinished, setIntroFinished] = useState(false)
  const [customFailed, setCustomFailed] = useState(false)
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
      <h1 className={`pinkie-greeting speech-balloon${pinkieReady || celebrating ? ' pinkie-greeting--visible' : ''}`} tabIndex={-1}>
        Happy birthday{name && `, ${name}`}!
      </h1>
      <button className={`garden-guests pony-tap${celebrating ? ' garden-guests--visible' : ''}`} type="button"
        aria-label="Make the garden ponies hop" aria-hidden={!celebrating} disabled={!celebrating} onClick={hopOnTap}>
        <img src={gardenGuests} alt="The Mane Six at the garden party, with Fluttershy holding a birthday cake and the others holding presents"
          onLoad={() => setGuestsReady(true)} onError={() => setGuestsReady(true)} />
      </button>
      {celebrating && !reduceMotion && <ScreenEffect kind="confetti" />}
    </GardenStage>
  )
}

export function GroupHug({ hugs, reduceMotion, sceneRef, onHug }) {
  const [ready, setReady] = useState(false)
  const hugged = ready && hugs > 0

  return (
    <GardenStage kind="hug" sceneRef={sceneRef}>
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

export function CandleRevealTap({ onReveal }) {
  const button = useRef(null)
  useEffect(() => { button.current?.focus({ preventScroll: true }) }, [])
  return createPortal(
    <button ref={button} type="button" className="candle-tap-surface candle-reveal-tap"
      aria-label="Reveal Pinkie Pie" onClick={onReveal} />,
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
          <PinkiePortrait label="Pinkie Pie waving proudly" />
        </div>
        <p className="candle-pinkie-speech speech-balloon" id="candle-pinkie-speech" aria-live="polite" aria-atomic="true">
          {showLastLine ? 'Oh! One Last Thing...' : `I’m so proud of you${name ? `, ${name}` : ''}!`}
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
            aria-disabled={!isLit} onClick={() => { if (isLit) onBlowOut(index) }}>
            <span className="candle-flame" aria-hidden="true" />
            <span className="candle-wick" aria-hidden="true" />
            <span className="candle-stick" aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  )
}
