import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from 'motion/react'
import config from './config.js'
import { Backdrop, BalloonCrest, Cake, CandleRevealTap, CandleSurprise, Envelope, GardenGreeting, GiftScene, GroupHug, LetterDelivery, LetterWish, Sparkle, WelcomePinkie, WishWhisper } from './BirthdayArt.jsx'
import ScreenEffect from './ScreenEffect.jsx'

const chapters = ['Surprise', 'Birthday greeting', 'Birthday letter', 'Make a wish', 'Birthday hug']

function Button({ children, onClick, disabled }) {
  return <button className="party-button" type="button" onClick={onClick} disabled={disabled}>{children}</button>
}

function Welcome({ onOpen, reduceMotion }) {
  const [opening, setOpening] = useState(false)
  const name = config.girlfriendName.trim()

  function openGift() {
    if (reduceMotion) onOpen()
    else setOpening(true)
  }

  return (
    <>
      <h1 tabIndex={-1}>Psst{name && `, ${name}`}…</h1>
      <GiftScene sender={config.senderName} opening={opening} onOpen={openGift} onOpened={onOpen} />
      <p className="chapter-copy">Pinkie Pie helped me get your birthday surprise ready.</p>
      <Button onClick={openGift} disabled={opening}>Open your surprise</Button>
    </>
  )
}

function Greeting({ onContinue, reduceMotion }) {
  const [celebrating, setCelebrating] = useState(false)

  return (
    <>
      <GardenGreeting name={config.girlfriendName.trim()} reduceMotion={reduceMotion} onReveal={setCelebrating} />
      <p className="birthday-date">{config.birthdayDate} 💕</p>
      <p className="chapter-copy">{config.greetingMessage}</p>
      {(celebrating || reduceMotion) && <Button onClick={onContinue}>💌 I Have Something to Tell You...</Button>}
    </>
  )
}

function BirthdayLetter({ onContinue, reduceMotion }) {
  const [open, setOpen] = useState(false)
  const heading = useRef(null)
  const addressee = config.girlfriendName ? `For ${config.girlfriendName}` : 'For you'

  function openLetter() {
    setOpen(true)
    heading.current?.focus({ preventScroll: true })
  }

  return (
    <>
      <h1 tabIndex={-1} ref={heading}>My Birthday Letter</h1>
      <div className={`letter-stage${open ? ' letter-stage--open' : ''}`}>
        <Envelope open={open} onOpen={openLetter} />
        {open && (
          <m.div
            id="birthday-letter"
            className="letter-reveal"
            initial={reduceMotion ? false : { opacity: 0, y: 26, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.44, delay: reduceMotion ? 0 : 0.16, ease: [0.2, 0.72, 0.25, 1] }}
          >
            <article className="letter-paper">
              <p className="letter-text">{config.personalLetter}</p>
              <footer className="letter-signature">
                <p>With all my love, 💗</p>
                <p>{config.senderName}</p>
              </footer>
            </article>
            <LetterWish onContinue={onContinue} />
          </m.div>
        )}
      </div>
      {!open && (
        <>
          <p className="envelope-addressee">{addressee}</p>
          <LetterDelivery sender={config.senderName} onOpen={openLetter} />
        </>
      )}
      {open && !reduceMotion && <ScreenEffect kind="letter" />}
    </>
  )
}

function Wish({ onContinue, reduceMotion }) {
  const [{ lit, wishOrigin }, setCandles] = useState({ lit: [true, true, true], wishOrigin: null })
  const [showPinkie, setShowPinkie] = useState(false)
  const allOut = wishOrigin !== null

  function blowOut(index, origin) {
    setCandles((previous) => {
      const remaining = previous.lit.map((candle, position) => position === index ? false : candle)
      return { lit: remaining, wishOrigin: remaining.some(Boolean) ? null : origin }
    })
  }

  return (
    <>
      <h1 tabIndex={-1}>🎂 Make a Wish, Birthday Girl!</h1>
      <Cake lit={lit} onBlowOut={blowOut} />
      <div className="wish-message" role="status">
        {allOut ? (
          <p className="chapter-copy">I hope all your wishes come true, my love. 💕</p>
        ) : <p className="chapter-copy">Tap each candle to blow it out.</p>}
      </div>
      {allOut && !showPinkie && (
        <>
          <WishWhisper />
          <CandleRevealTap origin={wishOrigin} onReveal={() => setShowPinkie(true)} />
        </>
      )}
      {showPinkie && <CandleSurprise name={config.girlfriendName.trim()} reduceMotion={reduceMotion} onContinue={onContinue} />}
    </>
  )
}

function Ending({ reduceMotion }) {
  const [hugs, setHugs] = useState(0)
  const hugScene = useRef(null)

  function sendHug() {
    hugScene.current?.scrollIntoView({ block: 'nearest' })
    setHugs((count) => count + 1)
  }

  return (
    <>
      <GroupHug name={config.girlfriendName.trim()} hugs={hugs} sceneRef={hugScene} reduceMotion={reduceMotion} onHug={sendHug} />
      <p className="chapter-copy ending-copy">{config.endingMessage}</p>
      <div className="heart-divider" aria-hidden="true">♡</div>
      <h1 tabIndex={-1}>Happy Birthday,  My Babyy! 👑</h1>
      <Button onClick={sendHug}>💖 Sending You a Hug!</Button>
      <div role="status">
        {hugs > 0 && <p className="hug-message">BIGGEST VIRTUAL HUG EVER! 🫂💕</p>}
      </div>
    </>
  )
}

function Chapter({ step, reduceMotion, showSparkles, children }) {
  const card = useRef(null)

  useEffect(() => {
    if (step > 0) {
      window.scrollTo(0, 0)
      card.current?.querySelector('h1')?.focus({ preventScroll: true })
    }
  }, [step])

  return (
    <m.section
      ref={card}
      className={`stationery-card stationery-card--${step} relative w-full text-center`}
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
      transition={{ duration: reduceMotion ? 0 : 0.2 }}
    >
      {showSparkles && (
        <>
          <Sparkle className="card-sparkle card-sparkle--left" />
          <Sparkle className="card-sparkle card-sparkle--right" />
        </>
      )}
      <div className="chapter-content relative flex flex-col items-center">
        {children}
        <ol className="chapter-progress flex justify-center" aria-label="Gift progress">
          {chapters.map((chapter, index) => (
            <li key={chapter} aria-current={index === step ? 'step' : undefined}>
              <span className="sr-only">{chapter}</span>
            </li>
          ))}
        </ol>
      </div>
    </m.section>
  )
}

export default function App() {
  const [step, setStep] = useState(0)
  const reduceMotion = useReducedMotion()
  const paperChapter = step === 0 || step === 2

  return (
    <LazyMotion features={domAnimation} strict>
      <main className={`gift-page${paperChapter ? ' gift-page--paper' : ''} relative isolate flex flex-col items-center`} data-chapter={step}>
        {!paperChapter && (
          <>
            <Backdrop />
            <BalloonCrest />
          </>
        )}
        {step === 0 && <WelcomePinkie />}
        <AnimatePresence initial={false} mode="wait">
          <Chapter key={step} step={step} reduceMotion={reduceMotion} showSparkles={!paperChapter}>
            {step === 0 && <Welcome onOpen={() => setStep(1)} reduceMotion={reduceMotion} />}
            {step === 1 && <Greeting onContinue={() => setStep(2)} reduceMotion={reduceMotion} />}
            {step === 2 && <BirthdayLetter onContinue={() => setStep(3)} reduceMotion={reduceMotion} />}
            {step === 3 && <Wish onContinue={() => setStep(4)} reduceMotion={reduceMotion} />}
            {step === 4 && <Ending reduceMotion={reduceMotion} />}
          </Chapter>
        </AnimatePresence>
      </main>
    </LazyMotion>
  )
}
