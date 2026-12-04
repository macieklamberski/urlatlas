import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { PageCase, PlayerCase, PlayerMainUrlCase } from './cases.js'
import { expectFeedHint, expectMainUrl, expectRead } from './cases.js'
import { redcircle } from './redcircle.js'

const feedClaimValues: Array<string> = [
  'https://feeds.redcircle.com/00000000-0000-4000-8000-000000000000',
  'http://feeds.redcircle.com/00000000-0000-4000-8000-000000000000',
  'https://feeds.redcircle.com/00000000-0000-4000-8000-000000000000?_gl=1*696p1f*_gcl_au*OTYz.',
]

const edgeFeedClaimValues: Array<string> = [
  'https://feeds.redcircle.com/00000000-0000-4000-8000-000000000000/',
]

const pageCases: Array<PageCase> = [
  [
    'https://redcircle.com/shows/japanese-with-alice',
    'slug',
    { host: 'redcircle.com', slug: 'japanese-with-alice', scheme: 'https' },
  ],
  [
    'https://redcircle.com/shows/japanese-with-alice/ep/0af0d3c2',
    'slug',
    { host: 'redcircle.com', slug: 'japanese-with-alice', scheme: 'https' },
  ],
  [
    'https://redcircle.com/shows/7a4e5c0d-5b1f-4c4e-9b7a-2f3d4e5f6a7b',
    'show',
    { host: 'redcircle.com', showUuid: '7a4e5c0d-5b1f-4c4e-9b7a-2f3d4e5f6a7b', scheme: 'https' },
  ],
  [
    'https://www.redcircle.com/shows/7a4e5c0d-5b1f-4c4e-9b7a-2f3d4e5f6a7b/ep/0af0d3c2',
    'show',
    {
      host: 'www.redcircle.com',
      showUuid: '7a4e5c0d-5b1f-4c4e-9b7a-2f3d4e5f6a7b',
      scheme: 'https',
    },
  ],
]

const refusedPageValues: Array<string> = [
  'https://example.com/shows/7a4e5c0d-5b1f-4c4e-9b7a-2f3d4e5f6a7b',
  'https://redcircle.com/showsx/japanese-with-alice',
  'https://redcircle.com/',
  'not-a-url',
]

const playerCases: Array<PlayerCase> = [
  [
    'https://redcircle.com/embedded-player/sh/638d4a39-ade6-47d8-9dd2-aa1cc5bef21a/ep/cb6cd735-0017-48dd-b387-ecc8a20818e5',
    'episode',
    {
      showUuid: '638d4a39-ade6-47d8-9dd2-aa1cc5bef21a',
      episodeUuid: 'cb6cd735-0017-48dd-b387-ecc8a20818e5',
    },
  ],
  [
    'https://api.podcache.net/embedded-player/sh/638d4a39-ade6-47d8-9dd2-aa1cc5bef21a/ep/cb6cd735-0017-48dd-b387-ecc8a20818e5',
    'episode',
    {
      scheme: 'https',
      host: 'api.podcache.net',
      showUuid: '638d4a39-ade6-47d8-9dd2-aa1cc5bef21a',
      episodeUuid: 'cb6cd735-0017-48dd-b387-ecc8a20818e5',
    },
  ],
  [
    'https://redcircle.com/shows/638d4a39-ade6-47d8-9dd2-aa1cc5bef21a/episodes/cb6cd735-0017-48dd-b387-ecc8a20818e5',
    'episode',
    {
      showUuid: '638d4a39-ade6-47d8-9dd2-aa1cc5bef21a',
      episodeUuid: 'cb6cd735-0017-48dd-b387-ecc8a20818e5',
    },
  ],
  [
    'https://redcircle.com/embedded-show-webplayer/7bc4f231-9280-445a-a62b-b5727083ddca?theme=dark',
    'show',
    { showUuid: '7bc4f231-9280-445a-a62b-b5727083ddca' },
  ],
  [
    'https://redcircle.com/shows/7bc4f231-9280-445a-a62b-b5727083ddca',
    'show',
    { showUuid: '7bc4f231-9280-445a-a62b-b5727083ddca' },
  ],
  [
    'https://api.podcache.net/embedded-show-player/sh/7bc4f231-9280-445a-a62b-b5727083ddca',
    'show',
    { showUuid: '7bc4f231-9280-445a-a62b-b5727083ddca' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://redcircle.com/embedded-player/sh/638d4a39-ade6-47d8-9dd2-aa1cc5bef21a/ep/cb6cd735-0017-48dd-b387-ecc8a20818e5/',
    'episode',
    {
      showUuid: '638d4a39-ade6-47d8-9dd2-aa1cc5bef21a',
      episodeUuid: 'cb6cd735-0017-48dd-b387-ecc8a20818e5',
    },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://redcircle.com/embedded-player/sh/638d4a39-ade6-47d8-9dd2-aa1cc5bef21a/ep/latest',
  'https://redcircle.com/Embedded-Player/sh/638d4a39-ade6-47d8-9dd2-aa1cc5bef21a/ep/cb6cd735-0017-48dd-b387-ecc8a20818e5',
  'https://redcircle.com/embedded-player/show/638d4a39-ade6-47d8-9dd2-aa1cc5bef21a/ep/cb6cd735-0017-48dd-b387-ecc8a20818e5',
  'https://redcircle.com/embedded-player/sh/638d4a39-ade6-47d8-9dd2-aa1cc5bef21a',
  'https://redcircle.com/embedded-show-player/sh/7bc4f231-9280-445a-a62b-b5727083ddca',
  'https://api.podcache.net/embedded-show-player/sh/my-show',
  'https://redcircle.com/constructor/sh/638d4a39-ade6-47d8-9dd2-aa1cc5bef21a/ep/cb6cd735-0017-48dd-b387-ecc8a20818e5',
  'https://evil.test/embedded-player/sh/638d4a39-ade6-47d8-9dd2-aa1cc5bef21a/ep/cb6cd735-0017-48dd-b387-ecc8a20818e5',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://api.podcache.net/embedded-player/sh/638d4a39-ade6-47d8-9dd2-aa1cc5bef21a/ep/cb6cd735-0017-48dd-b387-ecc8a20818e5',
    'https://redcircle.com/embedded-player/sh/638d4a39-ade6-47d8-9dd2-aa1cc5bef21a/ep/cb6cd735-0017-48dd-b387-ecc8a20818e5',
  ],
  [
    'https://redcircle.com/embedded-player/sh/638d4a39-ade6-47d8-9dd2-aa1cc5bef21a/ep/cb6cd735-0017-48dd-b387-ecc8a20818e5?utm_source=rss',
    'https://redcircle.com/embedded-player/sh/638d4a39-ade6-47d8-9dd2-aa1cc5bef21a/ep/cb6cd735-0017-48dd-b387-ecc8a20818e5',
  ],
  [
    'https://redcircle.com/shows/7bc4f231-9280-445a-a62b-b5727083ddca',
    'https://redcircle.com/embedded-show-webplayer/7bc4f231-9280-445a-a62b-b5727083ddca',
  ],
  [
    'https://api.podcache.net/embedded-show-player/sh/7bc4f231-9280-445a-a62b-b5727083ddca?theme=light',
    'https://redcircle.com/embedded-show-webplayer/7bc4f231-9280-445a-a62b-b5727083ddca',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.redcircle.com/embedded-show-webplayer/7bc4f231-9280-445a-a62b-b5727083ddca',
    'https://redcircle.com/embedded-show-webplayer/7bc4f231-9280-445a-a62b-b5727083ddca',
  ],
]

describe('redcircle', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimValues)('should return the show hint of %s', (value) => {
      expectFeedHint(redcircle, [value, { key: 'redcircle:show' }], false)
    })

    it('should return undefined for the feed host root', () => {
      const value = 'https://feeds.redcircle.com/'

      expect(redcircle.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a path below a show feed', () => {
      const value = 'https://feeds.redcircle.com/00000000-0000-4000-8000-000000000000/extra'

      expect(redcircle.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a show page', () => {
      const value = 'https://redcircle.com/shows/00000000-0000-4000-8000-000000000000'

      expect(redcircle.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the feed path on the page host', () => {
      const value = 'https://redcircle.com/00000000-0000-4000-8000-000000000000'

      expect(redcircle.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/00000000-0000-4000-8000-000000000000'

      expect(redcircle.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path of a show slug', () => {
      const value = 'https://feeds.redcircle.com/alice-show'

      expect(redcircle.feeds.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimValues)('should return the show hint of %s', (value) => {
        expectFeedHint(redcircle, [value, { key: 'redcircle:show' }], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a show', () => {
      const value = { showUuid: '00000000-0000-4000-8000-000000000000' }
      const expected = 'https://feeds.redcircle.com/00000000-0000-4000-8000-000000000000'

      expect(redcircle.feeds.getFeedUrl('show', { values: value })).toBe(expected)
    })

    it('should return undefined for the show feed without a show uuid', () => {
      const value = {}

      expect(redcircle.feeds.getFeedUrl('show', { values: value })).toBeUndefined()
    })

    it('should return undefined for the show feed of a show slug', () => {
      const value = { showUuid: 'alice-show' }

      expect(redcircle.feeds.getFeedUrl('show', { values: value })).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a show with its hint', () => {
      const value = { showUuid: '00000000-0000-4000-8000-000000000000' }
      const expected: FeedEntry = {
        uri: 'https://feeds.redcircle.com/00000000-0000-4000-8000-000000000000',
        hint: { key: 'redcircle:show' },
      }

      expect(redcircle.feeds.getFeedEntry('show', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write a show feed over http as its main URL', () => {
      const value = 'http://feeds.redcircle.com/00000000-0000-4000-8000-000000000000'
      const expected = 'https://feeds.redcircle.com/00000000-0000-4000-8000-000000000000'

      expect(getMainFeedUrl(value, [redcircle])).toBe(expected)
    })

    it('should keep a show feed already on its main URL', () => {
      const value = 'https://feeds.redcircle.com/00000000-0000-4000-8000-000000000000'

      expect(getMainFeedUrl(value, [redcircle])).toBe(value)
    })

    it('should write a show feed with a trailing slash as its main URL', () => {
      const value = 'https://feeds.redcircle.com/00000000-0000-4000-8000-000000000000/'
      const expected = 'https://feeds.redcircle.com/00000000-0000-4000-8000-000000000000'

      expect(getMainFeedUrl(value, [redcircle])).toBe(expected)
    })

    it('should return undefined for another host', () => {
      const value = 'http://example.com/00000000-0000-4000-8000-000000000000'

      expect(getMainFeedUrl(value, [redcircle])).toBeUndefined()
    })

    it('should return undefined for a feed path of a show slug', () => {
      const value = 'http://feeds.redcircle.com/alice-show'

      expect(getMainFeedUrl(value, [redcircle])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(redcircle.pages, [value, key, params], false)
    })

    it.each(refusedPageValues)('should return undefined for %s', (value) => {
      expect(redcircle.pages.readUrl(value)).toBeUndefined()
    })

    it('should read a capitalized route word as a lenient match', () => {
      const value = 'https://redcircle.com/Shows/japanese-with-alice'
      const page = redcircle.pages.readUrl(value)

      expect(page?.key).toBe('slug')
      expect(page?.isLenientMatch).toBe(true)
    })
  })

  describe('embeds', () => {
    it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(redcircle.embeds, [value, key, params], false)
    })

    it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
      expect(redcircle.embeds.readUrl(value)).toBeUndefined()
    })

    it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(redcircle.embeds, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
        expectRead(redcircle.embeds, [value, key, params], true)
      })

      it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainUrl(redcircle.embeds, [value, expected], true)
      })
    })
  })
})
