import { motion } from 'framer-motion'
import { Star, Plus, Check } from 'lucide-react'
import Poster from './Poster'

export default function MovieCard({ movie, onOpen, isSaved, onToggleSave, index }) {
  return (
    <motion.article
      layoutId={`card-${movie.id}`}
      className="movie-card"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.4, delay: Math.min(index, 8) * 0.04 }}
      whileHover={{ y: -6 }}
      layout
    >
      <button className="movie-card__poster-btn" onClick={() => onOpen(movie)}>
        <Poster movie={movie} />
        <div className="movie-card__scrim" />
      </button>

      <button
        className={`save-btn ${isSaved ? 'save-btn--active' : ''}`}
        onClick={() => onToggleSave(movie.id)}
        aria-pressed={isSaved}
        aria-label={isSaved ? `Remove ${movie.title} from watchlist` : `Add ${movie.title} to watchlist`}
      >
        {isSaved ? <Check size={16} /> : <Plus size={16} />}
      </button>

      <div className="movie-card__body">
        <h3 className="movie-card__title">{movie.title}</h3>
        <div className="movie-card__meta">
          <span className="rating">
            <Star size={13} fill="var(--gold)" strokeWidth={0} />
            {movie.rating.toFixed(1)}
          </span>
          <span className="dot">·</span>
          <span>{movie.year}</span>
          <span className="dot">·</span>
          <span>{movie.runtime}m</span>
        </div>
      </div>
    </motion.article>
  )
}
