import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { tiktok } from './tiktok.js'

const embedCases: Array<EmbedCase> = [
  ['https://www.tiktok.com/player/v1/7633882165272513815', 'video', { id: '7633882165272513815' }],
  [
    'https://tiktok.com/embed/v2/7636550859958045972',
    'video',
    { scheme: 'https', host: 'tiktok.com', id: '7636550859958045972' },
  ],
  [
    'https://tiktok.com/embed/7568177676003970326',
    'video',
    { scheme: 'https', host: 'tiktok.com', id: '7568177676003970326' },
  ],
  [
    'https://tiktok.com/@pm.yamaha/video/7636550859958045972',
    'video',
    { scheme: 'https', host: 'tiktok.com', handle: 'pm.yamaha', id: '7636550859958045972' },
  ],
  [
    'https://tiktok.com/@talis.library/photo/7652474036739427606',
    'video',
    { scheme: 'https', host: 'tiktok.com', handle: 'talis.library', id: '7652474036739427606' },
  ],
  [
    'https://tiktok.com/video/7520573541146692886',
    'video',
    { scheme: 'https', host: 'tiktok.com', id: '7520573541146692886' },
  ],
  ['https://m.tiktok.com/v/6808836928138448129.html', 'video', { id: '6808836928138448129' }],
  ['https://www.tiktok.com/embed/@pm.yamaha', 'creator', { handle: 'pm.yamaha' }],
  [
    'https://tiktok.com/@ott_races',
    'creator',
    { scheme: 'https', host: 'tiktok.com', handle: 'ott_races' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://www.tiktok.com/embed/v2/7636550859958045972/',
    'video',
    { scheme: 'https', host: 'www.tiktok.com', id: '7636550859958045972' },
  ],
  [
    'https://www.tiktok.com/@NBA',
    'creator',
    { scheme: 'https', host: 'www.tiktok.com', handle: 'NBA' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://www.tiktok.com/',
  'https://www.tiktok.com/EMBED/V2/7636550859958045972',
  'https://www.tiktok.com/embed/v2/latest',
  'https://www.tiktok.com/embed/v2/7520573541146692886/extra',
  'https://www.tiktok.com/@user/video/abc',
  'https://www.tiktok.com/@user/extra',
  'https://www.tiktok.com/x/embed/v2/7520573541146692886',
  'https://www.tiktok.com/tag/dance',
  'https://www.tiktok.com/music/original-sound-7001234567890123456',
  'https://www.tiktok.com/embed.js',
  'https://evil.test/embed/v2/7520573541146692886',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://tiktok.com/@talis.library/photo/7652474036739427606?is_from_webapp=1',
    'https://www.tiktok.com/player/v1/7652474036739427606',
  ],
  [
    'https://www.tiktok.com/player/v1/7655022967344139551?description=0&music_info=0&loop=1',
    'https://www.tiktok.com/player/v1/7655022967344139551?loop=1',
  ],
  [
    'https://m.tiktok.com/v/6808836928138448129.html',
    'https://www.tiktok.com/player/v1/6808836928138448129',
  ],
  ['https://www.tiktok.com/embed/@pm.yamaha', 'https://www.tiktok.com/embed/@pm.yamaha'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.tiktok.com/embed/v2/7481819442272374018?lang=es-ES&amp;referrer=https%3A%2F%2Fexample.com&amp;embedFrom=oembed',
    'https://www.tiktok.com/player/v1/7481819442272374018?lang=es-ES',
  ],
  [
    'https://www.tiktok.com/embed/7082054018259848453?is_from_webapp=1&sender_device=pc',
    'https://www.tiktok.com/player/v1/7082054018259848453',
  ],
  [
    'http://tiktok.com/@pm.yamaha/video/7636550859958045972?is_from_webapp=1&#038;sender_device=pc',
    'https://www.tiktok.com/player/v1/7636550859958045972',
  ],
  [
    'https://www.tiktok.com/@examplebaker?refer=embed',
    'https://www.tiktok.com/embed/@examplebaker',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.tiktok.com/embed/@cookingwithlynja', 'https://www.tiktok.com/@cookingwithlynja'],
  [
    'https://tiktok.com/@pm.yamaha/video/7636550859958045972',
    'https://www.tiktok.com/@pm.yamaha/video/7636550859958045972',
  ],
  [
    'https://tiktok.com/@talis.library/photo/7652474036739427606',
    'https://www.tiktok.com/@talis.library/video/7652474036739427606',
  ],
]

describe('tiktok', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(tiktok, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(tiktok.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(tiktok, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(tiktok.getPageUrl(value)).toBe(expected)
  })

  describe('a handle the caller passes', () => {
    it('should build the page of a video player under that handle', () => {
      const value = 'https://www.tiktok.com/player/v1/7636550859958045972'
      const pageOptions = { values: { handle: 'pm.yamaha' } }
      const expected = 'https://www.tiktok.com/@pm.yamaha/video/7636550859958045972'

      expect(tiktok.getPageUrl(value, pageOptions)).toBe(expected)
    })

    it('should keep the handle a watch page already names', () => {
      const value = 'https://www.tiktok.com/@pm.yamaha/video/7636550859958045972'
      const pageOptions = { values: { handle: 'talis.library' } }
      const expected = 'https://www.tiktok.com/@pm.yamaha/video/7636550859958045972'

      expect(tiktok.getPageUrl(value, pageOptions)).toBe(expected)
    })

    it('should build no page for a video player without one', () => {
      const value = 'https://www.tiktok.com/player/v1/7636550859958045972'

      expect(tiktok.getPageUrl(value)).toBeUndefined()
    })
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(tiktok, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(tiktok, [value, expected], true)
    })
  })
})
