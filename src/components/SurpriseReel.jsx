import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Shuffle, Star, Plus, Check, X } from 'lucide-react'
import Poster from './Poster'

const COUNT_STEPS = [3, 2, 1]

export default function SurpriseReel({ movies, isSaved, onToggleSave, onOpen }) {
  const [phase, setPhase] = useState('idle') // idle | counting | reveal
  const [countIndex, setCountIndex] = useState(0)
  const [pick, setPick] = useState(null)

  const start = useCallback(() => {
    const random = movies[Math.floor(Math.random() * movies.length)]
    setPick(random)
    setCountIndex(0)
    setPhase('counting')
  }, [movies])

  useEffect(() => {
    if (phase !== 'counting') return
    if (countIndex >= COUNT_STEPS.length) {
      setPhase('reveal')
      return
    }
    const t = setTimeout(() => setCountIndex((n) => n + 1), 600)
    return () => clearTimeout(t)
  }, [phase, countIndex])

  const close = () => setPhase('idle')

  return (
    <>
      <motion.button
        className="surprise-btn"
        onClick={start}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        <Shuffle size={18} />
        Surprise Me
      </motion.button>

      <AnimatePresence>
        {phase !== 'idle' && (
          <motion.div
            className="reel-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {phase === 'counting' && (
              <div className="leader" role="status" aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={countIndex}
                    className="leader__ring"
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 1.3, opacity: 0 }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                  >
                    <svg viewBox="0 0 120 120" className="leader__svg">
                      <circle cx="60" cy="60" r="54" className="leader__track" />
                      <motion.circle
                        cx="60"
                        cy="60"
                        r="54"
                        className="leader__sweep"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.58, ease: 'linear' }}
                      />
                      <line x1="60" y1="6" x2="60" y2="26" className="leader__tick" />
                      <line x1="60" y1="94" x2="60" y2="114" className="leader__tick" />
                      <line x1="6" y1="60" x2="26" y2="60" className="leader__tick" />
                      <line x1="94" y1="60" x2="114" y2="60" className="leader__tick" />
                    </svg>
                    <span className="leader__num">{COUNT_STEPS[countIndex]}</span>
                  </motion.div>
                </AnimatePresence>
                <p className="leader__label">Rolling the reel…</p>
              </div>
            )}

            {phase === 'reveal' && pick && (
              <motion.div
                className="reveal-card"
                initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              >
                <button className="reveal-card__close" onClick={close} aria-label="Close">
                  <X size={18} />
                </button>
                <p className="reveal-card__eyebrow">Tonight&apos;s Pick</p>
                <div className="reveal-card__body">
                  <Poster movie={pick} size="md" />
                  <div className="reveal-card__info">
                    <h3>{pick.title}</h3>
                    <div className="movie-card__meta">
                      <span className="rating">
                        <Star size={13} fill="var(--gold)" strokeWidth={0} />
                        {pick.rating.toFixed(1)}
                      </span>
                      <span className="dot">·</span>
                      <span>{pick.year}</span>
                      <span className="dot">·</span>
                      <span>{pick.runtime}m</span>
                    </div>
                    <p className="reveal-card__overview">{pick.overview}</p>
                    <div className="reveal-card__actions">
                      <button
                        className={`modal__cta ${isSaved(pick.id) ? 'modal__cta--active' : ''}`}
                        onClick={() => onToggleSave(pick.id)}
                      >
                        {isSaved(pick.id) ? <Check size={16} /> : <Plus size={16} />}
                        {isSaved(pick.id) ? 'Saved' : 'Add to Watchlist'}
                      </button>
                      <button
                        className="reveal-card__details"
                        onClick={() => {
                          close()
                          onOpen(pick)
                        }}
                      >
                        Full details
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
