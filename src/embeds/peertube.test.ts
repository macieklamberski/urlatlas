import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectRead } from '../platforms/cases.js'
import { peertube } from './peertube.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://tube.funfacts.de/videos/embed/4RnoEXF5EfXb8iZCjnJsx9',
    'video',
    { scheme: 'https', host: 'tube.funfacts.de', id: '4RnoEXF5EfXb8iZCjnJsx9' },
  ],
  [
    'https://tube.funfacts.de/videos/embed/1f300b16-b7bb-4d26-88c5-be7fc19ddd56',
    'video',
    { scheme: 'https', host: 'tube.funfacts.de', id: '1f300b16-b7bb-4d26-88c5-be7fc19ddd56' },
  ],
  [
    'https://tube.funfacts.de/w/4RnoEXF5EfXb8iZCjnJsx9?start=1s&stop=18s&p2p=0',
    'video',
    {
      scheme: 'https',
      host: 'tube.funfacts.de',
      id: '4RnoEXF5EfXb8iZCjnJsx9',
      start: '1s',
      stop: '18s',
    },
  ],
  [
    'https://tube.funfacts.de/videos/watch/1f300b16-b7bb-4d26-88c5-be7fc19ddd56',
    'video',
    { scheme: 'https', host: 'tube.funfacts.de', id: '1f300b16-b7bb-4d26-88c5-be7fc19ddd56' },
  ],
  [
    'https://video.mateuaguilo.com/video-playlists/embed/b3b96ff7-8791-4815-a2a5-54091b6da326?playlistPosition=2',
    'playlist',
    {
      scheme: 'https',
      host: 'video.mateuaguilo.com',
      id: 'b3b96ff7-8791-4815-a2a5-54091b6da326',
      playlistPosition: '2',
    },
  ],
  [
    'https://video.mateuaguilo.com/w/p/b3b96ff7-8791-4815-a2a5-54091b6da326',
    'playlist',
    { scheme: 'https', host: 'video.mateuaguilo.com', id: 'b3b96ff7-8791-4815-a2a5-54091b6da326' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://tube.funfacts.de/W/4RnoEXF5EfXb8iZCjnJsx9/',
    'video',
    { scheme: 'https', host: 'tube.funfacts.de', id: '4RnoEXF5EfXb8iZCjnJsx9' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://tube.funfacts.de/w/my-video',
  'https://tube.funfacts.de/w/4RnoEXF5EfXb8iZCjnJsx0',
  'https://tube.funfacts.de/w/p/rJqTfUEXmJVn8xWfyjGML0',
  'https://www.europe1.fr/videos/embed/941392',
  'https://marvel.com/videos/watch/5016',
  'https://video.mateuaguilo.com/video-playlists/embed/',
]

// A table on no hosts writes no main URL for a URL on any host, so the player is built from what
// the URL reads.
const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://tube.funfacts.de/w/4RnoEXF5EfXb8iZCjnJsx9?start=1s&stop=18s&p2p=0&autoplay=1',
    'https://tube.funfacts.de/videos/embed/4RnoEXF5EfXb8iZCjnJsx9?start=1s&stop=18s',
  ],
  [
    'https://tube.funfacts.de/videos/watch/1f300b16-b7bb-4d26-88c5-be7fc19ddd56',
    'https://tube.funfacts.de/videos/embed/1f300b16-b7bb-4d26-88c5-be7fc19ddd56',
  ],
  [
    'https://video.mateuaguilo.com/w/p/b3b96ff7-8791-4815-a2a5-54091b6da326?playlistPosition=2&warningTitle=0',
    'https://video.mateuaguilo.com/video-playlists/embed/b3b96ff7-8791-4815-a2a5-54091b6da326?playlistPosition=2',
  ],
]

describe('peertube', () => {
  const options = { isAnyHost: true }

  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(peertube, [value, key, params], false, options)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(peertube.readUrl(value, options)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should build %s as its player', (value, expected) => {
    const read = peertube.readUrl(value, options)

    expect(read && peertube.buildUrl(read.key, read.values)).toBe(expected)
  })

  it('should not read a player off any host', () => {
    const value = 'https://tube.funfacts.de/videos/embed/4RnoEXF5EfXb8iZCjnJsx9'

    expect(peertube.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(peertube, [value, key, params], true, options)
    })
  })
})
