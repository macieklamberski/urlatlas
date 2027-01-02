import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { cargo } from './cargo.js'

type CargoKey = Parameters<typeof cargo.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://cargocollective.com/gallery/rss', { key: 'cargo:gallery' }],
  ['https://cargocollective.com/rss/mondrian', { key: 'cargo:user' }],
  ['https://cargocollective.com/feed-rss.php?url=mondrian', { key: 'cargo:user' }],
  ['https://hronik.cargo.site/rss', { key: 'cargo:site' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://cargocollective.com/feed-rss.php?url=mondrian',
    'https://cargocollective.com/rss/mondrian',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://www.cargocollective.com/rss/ThatcherKeats/',
    'https://cargocollective.com/rss/thatcherkeats',
  ],
  ['https://hronik.cargo.site/rss/', 'https://hronik.cargo.site/rss'],
]

const feedLeftAloneUrls: Array<string> = [
  'https://cargocollective.com/mondrian',
  'https://example.com/rss',
]

const feedBuildCases: Array<[CargoKey, UrlValues, string]> = [
  ['gallery', {}, 'https://cargocollective.com/gallery/rss'],
  ['user', { user: 'mondrian' }, 'https://cargocollective.com/rss/mondrian'],
  ['site', { site: 'hronik' }, 'https://hronik.cargo.site/rss'],
  ['site', { host: 'example.com' }, 'https://example.com/rss'],
]

describe('cargo', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(cargo, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(cargo.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(cargo, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(cargo, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(cargo.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
