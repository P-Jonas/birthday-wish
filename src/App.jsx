import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from 'motion/react'
import config from './config.js'
import { Backdrop, BalloonCrest, Cake, CandleRevealTap, CandleSurprise, Envelope, GardenGreeting, GiftScene, GroupHug, LetterWish, Sparkle, WelcomePinkie } from './BirthdayArt.jsx'
import ScreenEffect from './ScreenEffect.jsx'

const chapters = ['Surprise', 'Birthday greeting', 'Birthday letter', 'Make a wish', 'Birthday hug']

function Button({ children, onClick }) {
  return <button className="party-button" type="button" onClick={onClick}>{children}</button>
}

function Welcome({ onOpen }) {
  return (
    <>
      <GiftScene />
      <h1 tabIndex={-1}>🎀 Psst... Someone Has a Surprise for You! 🎀</h1>
      <p className="chapter-copy">Pinkie Pie helped me prepare something special for your birthday! 💗</p>
      <Button onClick={onOpen}>🎁 Open Your Surprise!</Button>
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
      <Envelope open={open} onOpen={openLetter} />
      {open ? (
        <m.div
          id="birthday-letter"
          className="letter-reveal w-full"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: reduceMotion ? 0 : 0.18 }}
        >
          <article className="letter-paper">
            <div className="letter-decoration" aria-hidden="true">♡</div>
            <p className="letter-text">{config.personalLetter}</p>
            <footer className="letter-signature">
              <p>With all my love, 💗</p>
              <p>{config.senderName}</p>
            </footer>
          </article>
          <LetterWish onContinue={onContinue} />
        </m.div>
      ) : (
        <>
          <p className="envelope-addressee">{addressee}</p>
          <p className="chapter-copy">Tap the envelope to open your letter. 💌</p>
        </>
      )}
      {open && !reduceMotion && <ScreenEffect kind="letter" />}
    </>
  )
}

function Wish({ onContinue, reduceMotion }) {
  const [lit, setLit] = useState([true, true, true])
  const [showPinkie, setShowPinkie] = useState(false)
  const allOut = lit.every((candle) => !candle)

  function blowOut(index) {
    setLit((candles) => candles.map((candle, position) => position === index ? false : candle))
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
      {allOut && !showPinkie && <CandleRevealTap onReveal={() => setShowPinkie(true)} />}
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
      <GroupHug hugs={hugs} sceneRef={hugScene} reduceMotion={reduceMotion} onHug={sendHug} />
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

function Chapter({ step, reduceMotion, children }) {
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
      <Sparkle className="card-sparkle card-sparkle--left" />
      <Sparkle className="card-sparkle card-sparkle--right" />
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

  return (
    <LazyMotion features={domAnimation} strict>
      <main className={`gift-page${step === 0 ? ' gift-page--welcome' : ''} relative isolate flex flex-col items-center`}>
        <Backdrop />
        <BalloonCrest />
        {step === 0 && <WelcomePinkie />}
        <AnimatePresence initial={false} mode="wait">
          <Chapter key={step} step={step} reduceMotion={reduceMotion}>
            {step === 0 && <Welcome onOpen={() => setStep(1)} />}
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
