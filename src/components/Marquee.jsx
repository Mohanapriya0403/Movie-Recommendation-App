import { motion } from 'framer-motion'

function Bulbs({ count = 14 }) {
  return (
    <div className="bulb-row" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <motion.span
          key={i}
          className="bulb"
          animate={{ opacity: [0.35, 1, 0.35] }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: (i % 7) * 0.15,
          }}
        />
      ))}
    </div>
  )
}

export default function Marquee({ watchlistCount, onOpenWatchlist }) {
  return (
    <header className="marquee">
      <Bulbs />
      <div className="marquee__body">
        <motion.p
          className="marquee__eyebrow"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Now Booking · Tonight&apos;s Showing
        </motion.p>
        <motion.h1
          className="marquee__title"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          REEL MATCH
        </motion.h1>
        <motion.p
          className="marquee__tagline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Tell us the mood. We&apos;ll roll the film.
        </motion.p>

        <motion.button
          className="watchlist-toggle"
          onClick={onOpenWatchlist}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          My Watchlist
          <motion.span
            className="watchlist-toggle__count"
            key={watchlistCount}
            initial={{ scale: 1.4 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 15 }}
          >
            {watchlistCount}
          </motion.span>
        </motion.button>
      </div>
      <Bulbs />
    </header>
  )
}
