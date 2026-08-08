// Genre → gradient + accent glyph, used to paint each poster card.
// (No external images are used, so every poster is generated in CSS.)
export const GENRE_STYLES = {
  'Sci-Fi': { gradient: ['#1B2A4A', '#3E5C8A', '#8FD6FF'], glyph: '◈' },
  Action: { gradient: ['#4A1010', '#8A1F1F', '#E8B93E'], glyph: '▲' },
  Drama: { gradient: ['#2B1B2E', '#5B3A5E', '#E3B8C9'], glyph: '●' },
  Comedy: { gradient: ['#4A3410', '#8A6A1F', '#F3D97A'], glyph: '✦' },
  Horror: { gradient: ['#12100F', '#3A1414', '#B23A3A'], glyph: '▼' },
  Romance: { gradient: ['#3E1424', '#7A2A4A', '#F0A6C4'], glyph: '❖' },
  Thriller: { gradient: ['#101820', '#28405A', '#7FD6D6'], glyph: '◆' },
  Animation: { gradient: ['#0F3B36', '#1F6E5C', '#8FE3C0'], glyph: '✺' },
  Mystery: { gradient: ['#1A1424', '#3A2A5A', '#B79CE8'], glyph: '?' },
}

export const MOODS = [
  'Thrilling',
  'Mind-Bending',
  'Heartwarming',
  'Funny',
  'Dark & Spooky',
  'Epic',
  'Romantic',
  'Tense',
  'Whimsical',
  'Adrenaline-Fueled',
]

export const MOVIES = [
  {
    id: 1,
    title: 'Inception',
    year: 2010,
    genre: 'Sci-Fi',
    runtime: 148,
    rating: 8.8,
    moods: ['Mind-Bending', 'Thrilling'],
    overview:
      'A thief who steals secrets from inside dreams is offered a shot at redemption if he can plant an idea instead of stealing one.',
  },
  {
    id: 2,
    title: 'The Grand Budapest Hotel',
    year: 2014,
    genre: 'Comedy',
    runtime: 99,
    rating: 8.1,
    moods: ['Whimsical', 'Funny'],
    overview:
      'A dapper concierge and his loyal lobby boy become entangled in a stolen painting, a family fortune, and a very tidy prison break.',
  },
  {
    id: 3,
    title: 'Parasite',
    year: 2019,
    genre: 'Thriller',
    runtime: 132,
    rating: 8.5,
    moods: ['Tense', 'Mind-Bending'],
    overview:
      'A struggling family cons its way into the household of a wealthy one, until the class gap opens into something far darker.',
  },
  {
    id: 4,
    title: 'Spirited Away',
    year: 2001,
    genre: 'Animation',
    runtime: 125,
    rating: 8.6,
    moods: ['Whimsical', 'Heartwarming'],
    overview:
      'A young girl wanders into a spirit world of bathhouses and shapeshifters, and must work her way back to her own.',
  },
  {
    id: 5,
    title: 'Mad Max: Fury Road',
    year: 2015,
    genre: 'Action',
    runtime: 120,
    rating: 8.1,
    moods: ['Adrenaline-Fueled', 'Epic'],
    overview:
      'A rogue drifter and an armored rig commander tear across a scorched wasteland in a chase that barely stops to breathe.',
  },
  {
    id: 6,
    title: 'Eternal Sunshine of the Spotless Mind',
    year: 2004,
    genre: 'Romance',
    runtime: 108,
    rating: 8.3,
    moods: ['Romantic', 'Mind-Bending'],
    overview:
      'A heartbroken man undergoes a procedure to erase memories of his ex, and rediscovers why he fell for her along the way.',
  },
  {
    id: 7,
    title: 'Get Out',
    year: 2017,
    genre: 'Horror',
    runtime: 104,
    rating: 7.7,
    moods: ['Dark & Spooky', 'Tense'],
    overview:
      "A young man's visit to his girlfriend's family estate unravels into something far more sinister than awkward small talk.",
  },
  {
    id: 8,
    title: 'La La Land',
    year: 2016,
    genre: 'Romance',
    runtime: 128,
    rating: 8.0,
    moods: ['Romantic', 'Heartwarming'],
    overview:
      'A jazz pianist and an aspiring actress fall for each other in Los Angeles, chasing dreams that keep pulling them apart.',
  },
  {
    id: 9,
    title: 'The Dark Knight',
    year: 2008,
    genre: 'Action',
    runtime: 152,
    rating: 9.0,
    moods: ['Epic', 'Tense'],
    overview:
      "Gotham's fragile order collapses as a masked vigilante faces an agent of pure chaos with no plan and no limits.",
  },
  {
    id: 10,
    title: 'Whiplash',
    year: 2014,
    genre: 'Drama',
    runtime: 106,
    rating: 8.5,
    moods: ['Tense', 'Thrilling'],
    overview:
      'A young drummer pushes himself to the edge under a instructor whose idea of encouragement borders on abuse.',
  },
  {
    id: 11,
    title: 'Knives Out',
    year: 2019,
    genre: 'Mystery',
    runtime: 130,
    rating: 7.9,
    moods: ['Funny', 'Mind-Bending'],
    overview:
      'A famous crime novelist turns up dead, and every entitled relative in the house suddenly has a very good motive.',
  },
  {
    id: 12,
    title: 'Interstellar',
    year: 2014,
    genre: 'Sci-Fi',
    runtime: 169,
    rating: 8.7,
    moods: ['Epic', 'Mind-Bending'],
    overview:
      'A pilot leaves his children behind to search the stars for a new home, racing time itself to get back to them.',
  },
  {
    id: 13,
    title: 'The Grand Escape',
    year: 2018,
    genre: 'Comedy',
    runtime: 96,
    rating: 7.2,
    moods: ['Funny', 'Whimsical'],
    overview:
      'A disaster-prone office worker accidentally becomes the getaway driver for a heist he never agreed to join.',
  },
  {
    id: 14,
    title: 'Hereditary',
    year: 2018,
    genre: 'Horror',
    runtime: 127,
    rating: 7.3,
    moods: ['Dark & Spooky', 'Tense'],
    overview:
      'After a family tragedy, a mother starts to suspect the sinister forces at play run generations deeper than grief.',
  },
  {
    id: 15,
    title: 'Coco',
    year: 2017,
    genre: 'Animation',
    runtime: 105,
    rating: 8.4,
    moods: ['Heartwarming', 'Whimsical'],
    overview:
      "A boy who dreams of being a musician crosses into the Land of the Dead to uncover the truth about his family's past.",
  },
  {
    id: 16,
    title: 'Prisoners',
    year: 2013,
    genre: 'Thriller',
    runtime: 153,
    rating: 8.1,
    moods: ['Tense', 'Dark & Spooky'],
    overview:
      "When two children go missing, a desperate father takes the search into his own hands with escalating consequences.",
  },
  {
    id: 17,
    title: 'The Grand Voyage',
    year: 2021,
    genre: 'Sci-Fi',
    runtime: 141,
    rating: 7.6,
    moods: ['Epic', 'Adrenaline-Fueled'],
    overview:
      'A salvage crew answers a distress call from a derelict station and finds it was abandoned for a very deliberate reason.',
  },
  {
    id: 18,
    title: 'Little Women',
    year: 2019,
    genre: 'Drama',
    runtime: 135,
    rating: 7.8,
    moods: ['Heartwarming', 'Romantic'],
    overview:
      'Four sisters chase ambition, love, and independence in a story told out of order and full of warmth.',
  },
  {
    id: 19,
    title: 'John Wick',
    year: 2014,
    genre: 'Action',
    runtime: 101,
    rating: 7.4,
    moods: ['Adrenaline-Fueled', 'Thrilling'],
    overview:
      'A retired hitman returns to the life for one last, extremely thorough round of vengeance.',
  },
  {
    id: 20,
    title: 'Midnight Garden',
    year: 2020,
    genre: 'Mystery',
    runtime: 112,
    rating: 7.1,
    moods: ['Dark & Spooky', 'Mind-Bending'],
    overview:
      'A locksmith inherits a house with a garden that rearranges itself, and a will that insists she never leave after dark.',
  },
  {
    id: 21,
    title: 'Palm Springs',
    year: 2020,
    genre: 'Comedy',
    runtime: 90,
    rating: 7.4,
    moods: ['Funny', 'Romantic'],
    overview:
      'Two wedding guests stuck reliving the same day decide the only sane response is to stop taking it seriously.',
  },
  {
    id: 22,
    title: 'Arrival',
    year: 2016,
    genre: 'Sci-Fi',
    runtime: 116,
    rating: 7.9,
    moods: ['Mind-Bending', 'Epic'],
    overview:
      'A linguist is recruited to communicate with visitors whose language reshapes how she experiences time itself.',
  },
]
