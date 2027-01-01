import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { theConversation } from './theConversation.js'

type TheConversationKey = Parameters<typeof theConversation.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://theconversation.com/articles.atom?language=fr', { key: 'the-conversation:language' }],
  ['https://theconversation.com/articles.atom', { key: 'the-conversation:site' }],
  ['https://theconversation.com/topics/15m-1653/articles.atom', { key: 'the-conversation:topic' }],
  [
    'https://theconversation.com/institutions/baylor-university-1084/articles.atom',
    { key: 'the-conversation:institution' },
  ],
  [
    'https://theconversation.com/profiles/adam-kucharski-92561/articles.atom',
    { key: 'the-conversation:author' },
  ],
  [
    'https://theconversation.com/columns/adam-kucharski-92561.atom',
    { key: 'the-conversation:column' },
  ],
  ['https://theconversation.com/us/home-page.atom', { key: 'the-conversation:home-page' }],
  ['https://theconversation.com/us/articles.atom', { key: 'the-conversation:region' }],
  ['https://theconversation.com/us/technology/articles.atom', { key: 'the-conversation:section' }],
  ['https://theconversation.com/us/technology/news.atom', { key: 'the-conversation:news' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://theconversation.com/us/topics/15m-1653/articles.atom',
    'https://theconversation.com/topics/15m-1653/articles.atom',
  ],
]

const feedBuildCases: Array<[TheConversationKey, UrlValues, string]> = [
  ['site', {}, 'https://theconversation.com/articles.atom'],
  ['language', { language: 'fr' }, 'https://theconversation.com/articles.atom?language=fr'],
  ['region', { region: 'us' }, 'https://theconversation.com/us/articles.atom'],
  ['home-page', { region: 'us' }, 'https://theconversation.com/us/home-page.atom'],
  [
    'section',
    { region: 'us', section: 'technology' },
    'https://theconversation.com/us/technology/articles.atom',
  ],
  [
    'news',
    { region: 'us', section: 'technology' },
    'https://theconversation.com/us/technology/news.atom',
  ],
  ['topic', { topic: '15m-1653' }, 'https://theconversation.com/topics/15m-1653/articles.atom'],
  [
    'institution',
    { institution: 'baylor-university-1084' },
    'https://theconversation.com/institutions/baylor-university-1084/articles.atom',
  ],
  [
    'author',
    { author: 'adam-kucharski-92561' },
    'https://theconversation.com/profiles/adam-kucharski-92561/articles.atom',
  ],
  [
    'column',
    { column: 'adam-kucharski-92561' },
    'https://theconversation.com/columns/adam-kucharski-92561.atom',
  ],
]

describe('theConversation', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(theConversation, [value, expected], false)
    })

    it('should return undefined for an article page', () => {
      const value = 'https://theconversation.com/why-cats-purr-123456'

      expect(theConversation.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(theConversation, [value, expected], false)
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(theConversation.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
