import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { peertube } from './peertube.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://tube.funfacts.de/videos/embed/4RnoEXF5EfXb8iZCjnJsx9',
    'video',
    { host: 'tube.funfacts.de', id: '4RnoEXF5EfXb8iZCjnJsx9' },
  ],
  [
    'https://tube.funfacts.de/videos/embed/1f300b16-b7bb-4d26-88c5-be7fc19ddd56',
    'video',
    { host: 'tube.funfacts.de', id: '1f300b16-b7bb-4d26-88c5-be7fc19ddd56' },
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

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://tube.funfacts.de/W/4RnoEXF5EfXb8iZCjnJsx9/',
    'video',
    { scheme: 'https', host: 'tube.funfacts.de', id: '4RnoEXF5EfXb8iZCjnJsx9' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://tube.funfacts.de/w/my-video',
  'https://tube.funfacts.de/w/4RnoEXF5EfXb8iZCjnJsx0',
  'https://tube.funfacts.de/w/p/rJqTfUEXmJVn8xWfyjGML0',
  'https://www.europe1.fr/videos/embed/941392',
  'https://marvel.com/videos/watch/5016',
  'https://video.mateuaguilo.com/video-playlists/embed/',
]

// A table on no hosts writes no main URL for a URL on any host, so the player is built from what
// the URL reads.
const embedMainUrlCases: Array<EmbedMainUrlCase> = [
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
  [
    'http://tube.funfacts.de/videos/embed/4RnoEXF5EfXb8iZCjnJsx9',
    'https://tube.funfacts.de/videos/embed/4RnoEXF5EfXb8iZCjnJsx9',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://tube.funfacts.de/videos/embed/4RnoEXF5EfXb8iZCjnJsx9',
    'https://tube.funfacts.de/w/4RnoEXF5EfXb8iZCjnJsx9',
  ],
  [
    'https://video.mateuaguilo.com/video-playlists/embed/b3b96ff7-8791-4815-a2a5-54091b6da326?playlistPosition=2',
    'https://video.mateuaguilo.com/w/p/b3b96ff7-8791-4815-a2a5-54091b6da326',
  ],
]

describe('peertube', () => {
  const options = { isAnyHost: true }

  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(peertube, [value, key, params], false, options)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(peertube.readUrl(value, options)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should build %s as its embed', (value, expected) => {
    const read = peertube.readUrl(value, options)

    expect(read && peertube.buildUrl(read.key, read.values)).toBe(expected)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(peertube.getPageUrl(value, options)).toBe(expected)
  })

  it('should not read an embed off any host', () => {
    const value = 'https://tube.funfacts.de/videos/embed/4RnoEXF5EfXb8iZCjnJsx9'

    expect(peertube.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(peertube, [value, key, params], true, options)
    })
  })
})
