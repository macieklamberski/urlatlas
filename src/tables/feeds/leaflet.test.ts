import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { leaflet } from './leaflet.js'

type LeafletKey = Parameters<typeof leaflet.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://lab.leaflet.pub/rss', { key: 'leaflet:publication', format: 'rss' }],
  [
    'https://leaflet.pub/lish/did:plc:btxrwcaeyodrap5mnjw2fvmz/3lppk75kw7k26/rss',
    { key: 'leaflet:publication', format: 'rss' },
  ],
  ['https://lab.leaflet.pub/atom', { key: 'leaflet:publication', format: 'atom' }],
  [
    'https://leaflet.pub/lish/did:plc:btxrwcaeyodrap5mnjw2fvmz/3lppk75kw7k26/atom',
    { key: 'leaflet:publication', format: 'atom' },
  ],
  ['https://lab.leaflet.pub/json', { key: 'leaflet:publication', format: 'json' }],
  [
    'https://leaflet.pub/lish/did:plc:btxrwcaeyodrap5mnjw2fvmz/3lppk75kw7k26/json',
    { key: 'leaflet:publication', format: 'json' },
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://lab.leaflet.pub/rss/', 'https://lab.leaflet.pub/rss'],
]

const feedBuildCases: Array<[LeafletKey, UrlValues, string]> = [
  ['publication', { host: 'lab.leaflet.pub' }, 'https://lab.leaflet.pub/rss'],
  ['publication', { host: 'blog.example.com' }, 'https://blog.example.com/rss'],
  [
    'publication',
    { did: 'did:plc:btxrwcaeyodrap5mnjw2fvmz', publicationId: '3lppk75kw7k26' },
    'https://leaflet.pub/lish/did:plc:btxrwcaeyodrap5mnjw2fvmz/3lppk75kw7k26/rss',
  ],
]

describe('leaflet', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(leaflet, [value, expected], false)
    })

    it('should return undefined for the apex', () => {
      const value = 'https://leaflet.pub/rss'

      expect(leaflet.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(leaflet, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(leaflet.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
