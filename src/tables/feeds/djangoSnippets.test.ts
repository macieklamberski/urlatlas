import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { djangoSnippets } from './djangoSnippets.js'

type DjangoSnippetsKey = Parameters<typeof djangoSnippets.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://djangosnippets.org/feeds/author/jezdez.xml', { key: 'django-snippets:author' }],
  ['https://djangosnippets.org/feeds/author/jezdez', { key: 'django-snippets:author' }],
  ['https://djangosnippets.org/feeds/tag/login.xml', { key: 'django-snippets:tag' }],
  ['https://djangosnippets.org/feeds/tag/login', { key: 'django-snippets:tag' }],
  ['https://djangosnippets.org/feeds/language/python.xml', { key: 'django-snippets:language' }],
  ['https://djangosnippets.org/feeds/language/python', { key: 'django-snippets:language' }],
  ['https://djangosnippets.org/feeds/latest.xml', { key: 'django-snippets:latest' }],
  ['https://djangosnippets.org/feeds/latest', { key: 'django-snippets:latest' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://djangosnippets.org/feeds/author/jezdez/', { key: 'django-snippets:author' }],
  ['https://www.djangosnippets.org/feeds/latest.xml', { key: 'django-snippets:latest' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://djangosnippets.org/feeds/author/jezdez',
    'https://djangosnippets.org/feeds/author/jezdez.xml',
  ],
  ['https://djangosnippets.org/feeds/tag/login', 'https://djangosnippets.org/feeds/tag/login.xml'],
  [
    'https://djangosnippets.org/feeds/language/python',
    'https://djangosnippets.org/feeds/language/python.xml',
  ],
  ['https://djangosnippets.org/feeds/latest', 'https://djangosnippets.org/feeds/latest.xml'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://djangosnippets.org/feeds/latest/', 'https://djangosnippets.org/feeds/latest.xml'],
  [
    'http://www.djangosnippets.org/feeds/author/jezdez/',
    'http://djangosnippets.org/feeds/author/jezdez.xml',
  ],
]

const feedBuildCases: Array<[DjangoSnippetsKey, UrlValues, string]> = [
  ['author', { author: 'jezdez' }, 'https://djangosnippets.org/feeds/author/jezdez.xml'],
  ['tag', { tag: 'login' }, 'https://djangosnippets.org/feeds/tag/login.xml'],
  ['language', { language: 'python' }, 'https://djangosnippets.org/feeds/language/python.xml'],
  ['latest', {}, 'https://djangosnippets.org/feeds/latest.xml'],
]

describe('django-snippets', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(djangoSnippets, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(djangoSnippets, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(djangoSnippets, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(djangoSnippets, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(djangoSnippets.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
