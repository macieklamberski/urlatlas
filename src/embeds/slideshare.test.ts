import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { slideshare } from './slideshare.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://www.slideshare.net/slideshow/embed_code/key/6PCWPGFw9SwsAY',
    'deck',
    { embedKey: '6PCWPGFw9SwsAY' },
  ],
  [
    'https://de.slideshare.net/slideshow/embed_code/key/2nCJtB7MpHuSpf',
    'deck',
    { scheme: 'https', host: 'de.slideshare.net', embedKey: '2nCJtB7MpHuSpf' },
  ],
  ['https://www.slideshare.net/slideshow/embed_code/6435157', 'deck', { deckId: '6435157' }],
  [
    'https://slideshare.net/slideshow/embed_code/29123651',
    'deck',
    { scheme: 'https', host: 'slideshare.net', deckId: '29123651' },
  ],
  [
    'https://www.slideshare.net/slideshow/embed_code/102428855&doc=erasmus-180614083305',
    'deck',
    {
      scheme: 'https',
      host: 'www.slideshare.net',
      deckId: '102428855',
      settings: 'doc=erasmus-180614083305',
    },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://www.slideshare.net/SLIDESHOW/EMBED_CODE/KEY/6PCWPGFw9SwsAY',
    'deck',
    { embedKey: '6PCWPGFw9SwsAY' },
  ],
  ['https://www.slideshare.net/slideshow/embed_code/6435157/', 'deck', { deckId: '6435157' }],
]

const refusedPlayerValues: Array<string> = [
  'https://www.slideshare.net/haraldf',
  'https://www.slideshare.net/haraldf/business-quotes-for-2011',
  'https://www.slideshare.net/6435157',
  'https://www.slideshare.net/slideshow/embed_code/',
  'https://www.slideshare.net/slideshow/embed_code/key/',
  'https://www.slideshare.net/slideshow/embed_code/slide-1.jpg',
  'http://static.slidesharecdn.com/swf/ssplayer2.swf?doc=110103quotes&stripped_title=business-quotes-for-2011&userName=haraldf',
  'https://evil.test/slideshow/embed_code/key/6PCWPGFw9SwsAY',
  'https://slideshare.net.evil.test/slideshow/embed_code/6435157',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://de.slideshare.net/slideshow/embed_code/key/2nCJtB7MpHuSpf?startSlide=1',
    'https://www.slideshare.net/slideshow/embed_code/key/2nCJtB7MpHuSpf',
  ],
  [
    'http://www.slideshare.net/slideshow/embed_code/29123651',
    'https://www.slideshare.net/slideshow/embed_code/29123651',
  ],
  [
    'https://www.slideshare.net/slideshow/embed_code/102428855&doc=erasmus-180614083305',
    'https://www.slideshare.net/slideshow/embed_code/102428855',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.slideshare.net/SLIDESHOW/EMBED_CODE/6435157/',
    'https://www.slideshare.net/slideshow/embed_code/6435157',
  ],
]

describe('slideshare', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(slideshare, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(slideshare.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(slideshare, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(slideshare, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(slideshare, [value, expected], true)
    })
  })
})
