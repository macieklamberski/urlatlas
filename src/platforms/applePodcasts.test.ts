import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import { applePodcasts } from './applePodcasts.js'
import type { PageCase } from './cases.js'

const pageCases: Array<PageCase> = [
  [
    'https://podcasts.apple.com/us/podcast/the-daily/id1200361736',
    'podcast',
    { locale: 'us', name: 'the-daily', id: '1200361736' },
  ],
  [
    'https://podcasts.apple.com/us/podcast/id1200361736',
    'podcast',
    { locale: 'us', id: '1200361736' },
  ],
  [
    'https://podcasts.apple.com/podcast/the-daily/id1200361736',
    'podcast',
    { name: 'the-daily', id: '1200361736' },
  ],
  ['https://podcasts.apple.com/podcast/id1200361736', 'podcast', { id: '1200361736' }],
  [
    'https://podcasts.apple.com/us/podcast/the-daily/id1200361736?i=1000000000',
    'podcast',
    { locale: 'us', name: 'the-daily', id: '1200361736' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://podcasts.apple.com/US/Podcast/the-daily/id1200361736',
    'podcast',
    { locale: 'US', name: 'the-daily', id: '1200361736' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://podcasts.apple.com/us/podcast/the-daily/id123x',
  'https://podcasts.apple.com/us/artist/the-new-york-times/id121664449',
  'https://podcasts.apple.com/us/browse',
  'https://podcasts.apple.com/',
  'https://music.apple.com/us/album/something/id123',
  'not-a-url',
]

describe('applePodcasts', () => {
  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      const page: UrlMatch<string, UrlRow> | undefined = applePodcasts.pages.readUrl(value)

      expect(page?.key).toBe(key)
      expect(page?.values).toEqual(params)
      expect(page?.isLenientMatch).not.toBe(true)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(applePodcasts.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://podcasts.apple.com/us/Podcast/the-daily/id1200361736'
      const page = applePodcasts.pages.readUrl(value)

      expect(page?.key).toBe('podcast')
      expect(page?.isLenientMatch).toBe(true)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        const page: UrlMatch<string, UrlRow> | undefined = applePodcasts.pages.readUrl(value)

        expect(page?.key).toBe(key)
        expect(page?.values).toEqual(params)
      })
    })
  })
})
