import { useState, useMemo } from 'react'
import Marquee from './components/Marquee'
import MoodPicker from './components/MoodPicker'
import MovieGrid from './components/MovieGrid'
import MovieModal from './components/MovieModal'
import WatchlistDrawer from './components/WatchlistDrawer'
import SurpriseReel from './components/SurpriseReel'
import { MOVIES } from './data/movies'
import './App.css'

export default function App() {
  const [activeMood, setActiveMood] = useState(null)
  const [savedIds, setSavedIds] = useState([])
  const [openMovie, setOpenMovie] = useState(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const filteredMovies = useMemo(() => {
    if (!activeMood) return MOVIES
    return MOVIES.filter((m) => m.moods.includes(activeMood))
  }, [activeMood])

  const savedMovies = useMemo(
    () => MOVIES.filter((m) => savedIds.includes(m.id)),
    [savedIds]
  )

  const toggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  return (
    <div className="app">
      <Marquee watchlistCount={savedIds.length} onOpenWatchlist={() => setDrawerOpen(true)} />

      <main className="app__main">
        <section className="picker-section">
          <MoodPicker activeMood={activeMood} onSelect={setActiveMood} />
          <SurpriseReel
            movies={MOVIES}
            isSaved={(id) => savedIds.includes(id)}
            onToggleSave={toggleSave}
            onOpen={setOpenMovie}
          />
        </section>

        <section className="grid-section">
          <div className="grid-section__header">
            <h2>{activeMood ? activeMood : 'Now Showing'}</h2>
            <span className="grid-section__count">{filteredMovies.length} titles</span>
          </div>
          <MovieGrid
            movies={filteredMovies}
            onOpen={setOpenMovie}
            savedIds={savedIds}
            onToggleSave={toggleSave}
          />
        </section>
      </main>

      <footer className="app__footer">
        <p>Reel Match — built for people who stare at the app longer than the movie.</p>
      </footer>

      <MovieModal
        movie={openMovie}
        onClose={() => setOpenMovie(null)}
        isSaved={openMovie ? savedIds.includes(openMovie.id) : false}
        onToggleSave={toggleSave}
      />

      <WatchlistDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        movies={savedMovies}
        onRemove={toggleSave}
        onOpenMovie={(movie) => {
          setDrawerOpen(false)
          setOpenMovie(movie)
        }}
      />
    </div>
  )
}
