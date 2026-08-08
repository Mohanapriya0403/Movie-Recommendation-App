import { motion, AnimatePresence } from 'framer-motion'
import { Star, X, Plus, Check, Clock } from 'lucide-react'
import Poster from './Poster'

export default function MovieModal({ movie, onClose, isSaved, onToggleSave }) {
  return (
    <AnimatePresence>
      {movie && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            layoutId={`card-${movie.id}`}
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="modal__close" onClick={onClose} aria-label="Close">
              <X size={20} />
            </button>

            <div className="modal__poster">
              <Poster movie={movie} size="lg" />
            </div>

            <div className="modal__content">
              <div className="modal__moods">
                {movie.moods.map((m) => (
                  <span key={m} className="mood-tag">
                    {m}
                  </span>
                ))}
              </div>
              <h2 className="modal__title">{movie.title}</h2>
              <div className="modal__meta">
                <span className="rating rating--lg">
                  <Star size={16} fill="var(--gold)" strokeWidth={0} />
                  {movie.rating.toFixed(1)}
                </span>
                <span className="dot">·</span>
                <span>{movie.year}</span>
                <span className="dot">·</span>
                <span className="runtime">
                  <Clock size={14} />
                  {movie.runtime} min
                </span>
                <span className="dot">·</span>
                <span>{movie.genre}</span>
              </div>
              <p className="modal__overview">{movie.overview}</p>

              <button
                className={`modal__cta ${isSaved ? 'modal__cta--active' : ''}`}
                onClick={() => onToggleSave(movie.id)}
              >
                {isSaved ? <Check size={18} /> : <Plus size={18} />}
                {isSaved ? 'On Your Watchlist' : 'Add to Watchlist'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
