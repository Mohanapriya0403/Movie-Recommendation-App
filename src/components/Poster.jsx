import { GENRE_STYLES } from '../data/movies'

// Every poster is generated purely in CSS/SVG from the movie's genre —
// no external artwork, so each one is unique but consistent per genre.
export default function Poster({ movie, size = 'md' }) {
  const style = GENRE_STYLES[movie.genre] ?? GENRE_STYLES.Drama
  const [c1, c2, c3] = style.gradient

  return (
    <div
      className={`poster poster--${size}`}
      style={{
        background: `linear-gradient(155deg, ${c1} 0%, ${c2} 55%, ${c1} 100%)`,
      }}
    >
      <svg className="poster__texture" viewBox="0 0 200 300" preserveAspectRatio="none">
        <defs>
          <radialGradient id={`glow-${movie.id}`} cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor={c3} stopOpacity="0.55" />
            <stop offset="100%" stopColor={c3} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="200" height="300" fill={`url(#glow-${movie.id})`} />
      </svg>
      <span className="poster__glyph" style={{ color: c3 }}>
        {style.glyph}
      </span>
      <div className="poster__sprocket poster__sprocket--top" />
      <div className="poster__sprocket poster__sprocket--bottom" />
      <div className="poster__footer">
        <span className="poster__genre">{movie.genre}</span>
        <span className="poster__year">{movie.year}</span>
      </div>
    </div>
  )
}
