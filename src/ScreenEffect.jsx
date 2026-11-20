import { createPortal } from 'react-dom'

const palette = ['#e45a92', '#e5a629', '#539fd5', '#b761bf', '#f286a8']

const effects = {
  confetti: makeParticles(52, ['paper', 'paper', 'sparkle', 'paper']),
  letter: makeParticles(40, ['heart', 'dust', 'heart', 'sparkle', 'dust']),
  magic: makeParticles(48, ['sparkle', 'dust', 'sparkle', 'paper']),
  hug: makeParticles(46, ['heart', 'sparkle', 'heart', 'dust']),
}

function makeParticles(count, shapes) {
  return Array.from({ length: count }, (_, index) => {
    const x = 2 + (index * 37.3) % 96
    const y = index % 3 === 0 ? -9 - (index % 5) * 3 : (index * 19.4) % 92

    return {
      shape: shapes[index % shapes.length],
      style: {
        '--x': `${x}%`,
        '--y': `${y}%`,
        '--fall': `${110 - y}vh`,
        '--drift': `${(index % 9 - 4) * 11}px`,
        '--turn': `${(index % 5 - 2) * 92}deg`,
        '--color': palette[index % palette.length],
        '--delay': `${(index % 9) * 36}ms`,
        '--duration': `${1440 + (index % 7) * 148}ms`,
        '--size': `${8 + index % 8}px`,
      },
    }
  })
}

const symbols = { heart: '♥', sparkle: '✦' }

export default function ScreenEffect({ kind, insideDialog = false }) {
  const layer = (
    <div className={`screen-effect screen-effect--${kind}`} aria-hidden="true">
      {effects[kind].map(({ shape, style }, index) => (
        <span className={`screen-particle screen-particle--${shape}`} style={style} key={index}>
          {symbols[shape]}
        </span>
      ))}
    </div>
  )

  return insideDialog ? layer : createPortal(layer, document.body)
}
