import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { jwplayer } from './jwplayer.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://cdn.jwplayer.com/players/pMReMeXT-U4CTA3JQ.html',
    'media',
    { mediaId: 'pMReMeXT', playerId: 'U4CTA3JQ' },
  ],
  ['https://cdn.jwplayer.com/players/pMReMeXT.html', 'media', { mediaId: 'pMReMeXT' }],
  [
    'https://content.jwplatform.com/players/pMReMeXT-U4CTA3JQ.html',
    'media',
    { scheme: 'https', host: 'content.jwplatform.com', mediaId: 'pMReMeXT', playerId: 'U4CTA3JQ' },
  ],
  [
    'https://content.jwplatform.com/players/3yxeA1jN-owKqLLyJ.js',
    'media',
    { scheme: 'https', host: 'content.jwplatform.com', mediaId: '3yxeA1jN', playerId: 'owKqLLyJ' },
  ],
  [
    'https://cdn.jwplayer.com/previews/XtkmEUkk-mFslriqe',
    'media',
    { scheme: 'https', host: 'cdn.jwplayer.com', mediaId: 'XtkmEUkk', playerId: 'mFslriqe' },
  ],
  [
    'https://content.jwplatform.com/previews/pMReMeXT',
    'media',
    { scheme: 'https', host: 'content.jwplatform.com', mediaId: 'pMReMeXT' },
  ],
  [
    'https://cdn.jwplayer.com/players/H4GXr873-.html',
    'media',
    { scheme: 'https', host: 'cdn.jwplayer.com', mediaId: 'H4GXr873' },
  ],
  [
    'https://cdn.jwplayer.com/v2/media/m6LgPTlO',
    'media',
    { scheme: 'https', host: 'cdn.jwplayer.com', mediaId: 'm6LgPTlO' },
  ],
  [
    'https://content.jwplatform.com/feeds/m6LgPTlO.json',
    'media',
    { scheme: 'https', host: 'content.jwplatform.com', mediaId: 'm6LgPTlO' },
  ],
  [
    'https://content.jwplatform.com/jw6/m6LgPTlO.xml',
    'media',
    { scheme: 'https', host: 'content.jwplatform.com', mediaId: 'm6LgPTlO' },
  ],
  ['https://jwpsrv.com/feed/7kakZqpT.rss', 'media', { mediaId: '7kakZqpT' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://cdn.jwplayer.com/PLAYERS/pMReMeXT-U4CTA3JQ.HTML',
    'media',
    { mediaId: 'pMReMeXT', playerId: 'U4CTA3JQ' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://cdn.jwplayer.com/players',
  'https://cdn.jwplayer.com/v2/media/pMReMeXT/poster.jpg',
  'https://cdn.jwplayer.com/thumbs/H4mbSOk5-720.jpg',
  'https://content.jwplatform.com/libraries/TzPJRoGH.js',
  'https://cdn.jwplayer.com/videos/H4mbSOk5-480.mp4',
  'https://www.jwplayer.com/products',
  'https://evil.test/players/H4GXr873-abc12345.html',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'http://content.jwplatform.com/players/pMReMeXT-U4CTA3JQ.html',
    'https://cdn.jwplayer.com/players/pMReMeXT-U4CTA3JQ.html',
  ],
  [
    'https://cdn.jwplayer.com/players/3yxeA1jN-owKqLLyJ.js',
    'https://cdn.jwplayer.com/players/3yxeA1jN-owKqLLyJ.html',
  ],
  [
    'https://cdn.jwplayer.com/previews/XtkmEUkk-mFslriqe',
    'https://cdn.jwplayer.com/players/XtkmEUkk-mFslriqe.html',
  ],
  [
    'https://cdn.jwplayer.com/players/H4GXr873-.html',
    'https://cdn.jwplayer.com/players/H4GXr873.html',
  ],
  [
    'https://cdn.jwplayer.com/v2/media/hwhuyhFf?poster_width=640',
    'https://cdn.jwplayer.com/players/hwhuyhFf.html',
  ],
  [
    'https://cdn.jwplayer.com/v2/media/NEnylXdA#t',
    'https://cdn.jwplayer.com/players/NEnylXdA.html',
  ],
  ['http://jwpsrv.com/feed/7kakZqpT.rss', 'https://cdn.jwplayer.com/players/7kakZqpT.html'],
]

const anyHostEmbedCases: Array<EmbedCase> = [
  [
    'https://www.example.com/res/scraper/embed/?jwplayer_video_url=https%3A%2F%2Fcontent.jwplatform.com%2Fplayers%2FRYJX6dJj-4mfZ1NcF.js',
    'media',
    {
      scheme: 'https',
      host: 'www.example.com',
      scriptOrigin: 'https://content.jwplatform.com',
      mediaId: 'RYJX6dJj',
      playerId: '4mfZ1NcF',
    },
  ],
  [
    'https://www.example.com/res/scraper/embed/?jwplayer_video_url=//content.jwplatform.com/players/s4rryock-5Zdv3OJ1.js',
    'media',
    {
      scheme: 'https',
      host: 'www.example.com',
      scriptOrigin: '//content.jwplatform.com',
      mediaId: 's4rryock',
      playerId: '5Zdv3OJ1',
    },
  ],
]

const refusedAnyHostEmbedValues: Array<string> = [
  'https://www.example.com/res/scraper/embed/?jwplayer_video_url=https%3A%2F%2Fexample.org%2Fplayers%2FRYJX6dJj-4mfZ1NcF.js',
  'https://www.example.com/res/scraper/embed/?video_url=https%3A%2F%2Fcontent.jwplatform.com%2Fplayers%2FRYJX6dJj-4mfZ1NcF.js',
]

describe('jwplayer', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(jwplayer, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(jwplayer.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(jwplayer, [value, expected], false)
  })

  it('should build the embed of a media in its saved player', () => {
    const value = {
      mediaId: 'pMReMeXT',
      playerId: 'U4CTA3JQ',
    }
    const expected = 'https://cdn.jwplayer.com/players/pMReMeXT-U4CTA3JQ.html'

    expect(jwplayer.buildUrl('media', value)).toBe(expected)
  })

  it('should build the embed of a media in the default player', () => {
    const value = { mediaId: 'pMReMeXT' }
    const expected = 'https://cdn.jwplayer.com/players/pMReMeXT.html'

    expect(jwplayer.buildUrl('media', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(jwplayer, [value, key, params], true)
    })
  })

  describe('RebelMouse frame', () => {
    const options = { isAnyHost: true }

    it.each(anyHostEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(jwplayer, [value, key, params], false, options)
    })

    it.each(refusedAnyHostEmbedValues)('should return undefined for %s', (value) => {
      expect(jwplayer.readUrl(value, options)).toBeUndefined()
    })

    it('should build the player of the media the frame names', () => {
      const value =
        'https://www.example.com/res/scraper/embed/?jwplayer_video_url=https%3A%2F%2Fcontent.jwplatform.com%2Fplayers%2FRYJX6dJj-4mfZ1NcF.js'
      const values = jwplayer.readUrl(value, options)?.values ?? {}
      const expected = 'https://cdn.jwplayer.com/players/RYJX6dJj-4mfZ1NcF.html'

      expect(jwplayer.buildUrl('media', values)).toBe(expected)
    })

    it('should not read the frame off any host', () => {
      const value =
        'https://www.example.com/res/scraper/embed/?jwplayer_video_url=https%3A%2F%2Fcontent.jwplatform.com%2Fplayers%2FRYJX6dJj-4mfZ1NcF.js'

      expect(jwplayer.readUrl(value)).toBeUndefined()
    })
  })
})
