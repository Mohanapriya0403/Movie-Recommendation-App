import { motion, AnimatePresence } from 'framer-motion'
import { X, Trash2, Film } from 'lucide-react'
import Poster from './Poster'

export default function WatchlistDrawer({ isOpen, onClose, movies, onRemove, onOpenMovie }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            aria-label="Your watchlist"
          >
            <div className="drawer__header">
              <h2>Your Watchlist</h2>
              <button className="drawer__close" onClick={onClose} aria-label="Close watchlist">
                <X size={20} />
              </button>
            </div>

            {movies.length === 0 ? (
              <div className="drawer__empty">
                <Film size={28} />
                <p>Nothing queued up. Add a few reels to build tonight&apos;s lineup.</p>
              </div>
            ) : (
              <ul className="drawer__list">
                <AnimatePresence initial={false}>
                  {movies.map((movie) => (
                    <motion.li
                      key={movie.id}
                      className="drawer__item"
                      layout
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 40, height: 0, marginBottom: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <button
                        className="drawer__item-poster"
                        onClick={() => onOpenMovie(movie)}
                        aria-label={`Open details for ${movie.title}`}
                      >
                        <Poster movie={movie} size="sm" />
                      </button>
                      <div className="drawer__item-info">
                        <p className="drawer__item-title">{movie.title}</p>
                        <p className="drawer__item-meta">
                          {movie.genre} · {movie.year}
                        </p>
                      </div>
                      <button
                        className="drawer__remove"
                        onClick={() => onRemove(movie.id)}
                        aria-label={`Remove ${movie.title} from watchlist`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
