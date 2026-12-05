import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { omnystudio } from './omnystudio.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://omny.fm/shows/cjad-800/mulcair-what-was-going-on-with-bernard-drainville/embed',
    'clip',
    { show: 'cjad-800', clip: 'mulcair-what-was-going-on-with-bernard-drainville' },
  ],
  [
    'https://omny.fm/shows/the-show/an-episode/embed?media=Video&t=70m40s&style=cover',
    'clip',
    { show: 'the-show', clip: 'an-episode', media: 'Video', t: '70m40s' },
  ],
  [
    'https://omny.fm/shows/101-3-kdwb-clips/6AM-Hour-Holiday-Awkward/embed',
    'clip',
    { show: '101-3-kdwb-clips', clip: '6AM-Hour-Holiday-Awkward' },
  ],
  [
    'https://omny.fm/shows/the-show/playlists/embed',
    'clip',
    { show: 'the-show', clip: 'playlists' },
  ],
  [
    'https://omny.fm/shows/cjad-800/mulcair-what-was-going-on-with-bernard-drainville',
    'clip',
    {
      scheme: 'https',
      host: 'omny.fm',
      show: 'cjad-800',
      clip: 'mulcair-what-was-going-on-with-bernard-drainville',
    },
  ],
  [
    'https://omny.fm/shows/capetalk-breakfast/playlists/money-on-a-monday/embed?style=cover',
    'playlist',
    { show: 'capetalk-breakfast', playlist: 'money-on-a-monday' },
  ],
  [
    'https://omny.fm/shows/capetalk-breakfast/playlists/money-on-a-monday',
    'playlist',
    {
      scheme: 'https',
      host: 'omny.fm',
      show: 'capetalk-breakfast',
      playlist: 'money-on-a-monday',
    },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://www.omny.fm/shows/the-show/an-episode/embed/',
    'clip',
    { scheme: 'https', host: 'www.omny.fm', show: 'the-show', clip: 'an-episode' },
  ],
  [
    'https://omny.fm/SHOWS/the-show/an-episode/EMBED',
    'clip',
    { show: 'the-show', clip: 'an-episode' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://omny.fm/shows/the-show/an-episode/image.jpg',
  'https://omny.fm/shows/the-show/playlists/image.jpg',
  'https://omny.fm/shows/the-show/playlists/podcast.rss',
  'https://omny.fm/shows/embed',
  'https://omny.fm/x/shows/the-show/an-episode/embed',
  'https://omny.fm/about',
  'https://omny.fm.evil.test/shows/the-show/an-episode/embed',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://omny.fm/shows/cjad-800/mulcair-what-was-going-on-with-bernard-drainville/embed?style=Cover&autoplay=1',
    'https://omny.fm/shows/cjad-800/mulcair-what-was-going-on-with-bernard-drainville/embed',
  ],
  [
    'https://omny.fm/shows/the-shift/chris-parry-ceo-of-equity-guru-talks-to-us-about-a/embed?t=41m45s',
    'https://omny.fm/shows/the-shift/chris-parry-ceo-of-equity-guru-talks-to-us-about-a/embed?t=41m45s',
  ],
  [
    'https://omny.fm/shows/the-show/an-episode/embed?media=Video&utm_source=news',
    'https://omny.fm/shows/the-show/an-episode/embed?media=Video',
  ],
  [
    'http://omny.fm/shows/capetalk-breakfast/playlists/money-on-a-monday/embed',
    'https://omny.fm/shows/capetalk-breakfast/playlists/money-on-a-monday/embed',
  ],
  [
    'https://omny.fm/shows/cjad-800/mulcair-what-was-going-on-with-bernard-drainville',
    'https://omny.fm/shows/cjad-800/mulcair-what-was-going-on-with-bernard-drainville/embed',
  ],
  [
    'https://omny.fm/shows/capetalk-breakfast/playlists/money-on-a-monday',
    'https://omny.fm/shows/capetalk-breakfast/playlists/money-on-a-monday/embed',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.omny.fm/shows/the-show/an-episode/embed/',
    'https://omny.fm/shows/the-show/an-episode/embed',
  ],
  [
    'https://omny.fm/SHOWS/the-show/an-episode/EMBED',
    'https://omny.fm/shows/the-show/an-episode/embed',
  ],
]

describe('omnystudio', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(omnystudio, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(omnystudio.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(omnystudio, [value, expected], false)
  })

  it.todo('should return undefined for a show page that names no clip', () => {
    // `/shows/{show}/embed` and `/shows/{show}/playlists` read as a clip's page named `embed`
    // and `playlists`, and their main URLs answer 404.
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(omnystudio, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(omnystudio, [value, expected], true)
    })
  })
})
