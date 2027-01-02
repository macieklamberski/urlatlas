import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedMainUrlCase } from '../../platforms/cases.js'
import { weblate } from './weblate.js'

type WeblateKey = Parameters<typeof weblate.getFeedUrl>[0]

const feedKeyCases: Array<[string, WeblateKey]> = [
  ['https://example.com/exports/rss/language/fr/', 'language'],
  ['https://example.com/exports/rss/-/-/fr/', 'language'],
  ['https://example.com/exports/rss/garden/-/fr/', 'project-language'],
  ['https://example.com/exports/rss/garden/', 'project'],
  ['https://example.com/exports/rss/garden/website/', 'component'],
  ['https://example.com/exports/rss/garden/website/fr/', 'component'],
  ['https://example.com/exports/rss/', 'site'],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://example.com/exports/rss/-/-/fr/', 'https://example.com/exports/rss/language/fr/'],
  [
    'https://example.com/exports/rss/garden/website',
    'https://example.com/exports/rss/garden/website/',
  ],
]

const feedBuildCases: Array<[WeblateKey, UrlValues, string]> = [
  [
    'language',
    { scheme: 'https', host: 'example.com', language: 'fr' },
    'https://example.com/exports/rss/language/fr/',
  ],
  [
    'project-language',
    { scheme: 'https', host: 'example.com', project: 'garden', language: 'fr' },
    'https://example.com/exports/rss/garden/-/fr/',
  ],
  [
    'project',
    { scheme: 'https', host: 'example.com', project: 'garden' },
    'https://example.com/exports/rss/garden/',
  ],
  [
    'component',
    { scheme: 'https', host: 'example.com', project: 'garden', component: ['website', 'fr'] },
    'https://example.com/exports/rss/garden/website/fr/',
  ],
  ['site', { scheme: 'https', host: 'example.com' }, 'https://example.com/exports/rss/'],
]

describe('weblate', () => {
  describe('readUrl', () => {
    it.each(feedKeyCases)('should read %s as the %s feed', (value, expected) => {
      const options = { isAnyHost: true }
      const feed = weblate.readUrl(value, options)

      expect(feed?.key).toBe(expected)
    })
  })

  describe('getFeedHint', () => {
    it('should return undefined for a feed, since any site can carry its path', () => {
      const value = 'https://example.com/exports/rss/garden/website/'

      expect(weblate.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      const options = { isAnyHost: true }

      expect(weblate.getMainFeedUrl(value, options)).toBe(expected)
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(weblate.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
