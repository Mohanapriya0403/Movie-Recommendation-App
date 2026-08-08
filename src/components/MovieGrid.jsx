import { AnimatePresence, motion } from 'framer-motion'
import MovieCard from './MovieCard'

export default function MovieGrid({ movies, onOpen, savedIds, onToggleSave }) {
  if (movies.length === 0) {
    return (
      <motion.div
        className="empty-state"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <span className="empty-state__glyph">✂︎</span>
        <p>No reels match that mood yet. Try another one from the row above.</p>
      </motion.div>
    )
  }

  return (
    <motion.div className="movie-grid" layout>
      <AnimatePresence mode="popLayout">
        {movies.map((movie, i) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            index={i}
            onOpen={onOpen}
            isSaved={savedIds.includes(movie.id)}
            onToggleSave={onToggleSave}
          />
        ))}
      </AnimatePresence>
    </motion.div>
  )
}
