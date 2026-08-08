import { motion } from 'framer-motion'
import { MOODS } from '../data/movies'

export default function MoodPicker({ activeMood, onSelect }) {
  return (
    <nav className="mood-picker" aria-label="Filter by mood">
      <motion.button
        className={`mood-chip ${activeMood === null ? 'mood-chip--active' : ''}`}
        onClick={() => onSelect(null)}
        whileTap={{ scale: 0.94 }}
      >
        All Moods
      </motion.button>
      {MOODS.map((mood) => (
        <motion.button
          key={mood}
          className={`mood-chip ${activeMood === mood ? 'mood-chip--active' : ''}`}
          onClick={() => onSelect(mood)}
          whileTap={{ scale: 0.94 }}
          whileHover={{ y: -2 }}
        >
          {mood}
        </motion.button>
      ))}
    </nav>
  )
}
