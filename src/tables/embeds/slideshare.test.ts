import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { slideshare } from './slideshare.js'

const embedCases: Array<EmbedCase> = [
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

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://www.slideshare.net/SLIDESHOW/EMBED_CODE/KEY/6PCWPGFw9SwsAY',
    'deck',
    { embedKey: '6PCWPGFw9SwsAY' },
  ],
  ['https://www.slideshare.net/slideshow/embed_code/6435157/', 'deck', { deckId: '6435157' }],
]

const refusedEmbedValues: Array<string> = [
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

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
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

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.slideshare.net/SLIDESHOW/EMBED_CODE/6435157/',
    'https://www.slideshare.net/slideshow/embed_code/6435157',
  ],
]

const profileCases: Array<[string, Record<string, string>]> = [
  ['http://www.slideshare.net/haraldf', { account: 'haraldf' }],
  ['http://www.slideshare.net/PSFK', { account: 'PSFK' }],
]

describe('slideshare', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(slideshare, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(slideshare.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(slideshare, [value, expected], false)
  })

  it.each(profileCases)('should read %s as the author profile', (value, expected) => {
    const profile = slideshare.readProfileUrl(value)

    expect(profile?.values).toEqual(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(slideshare, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(slideshare, [value, expected], true)
    })
  })
})
