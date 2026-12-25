import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedEntry } from '../../types.js'
import { lichess } from './lichess.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://lichess.org/@/alice/blog.atom', { key: 'lichess:blog' }],
  ['https://lichess.org/@/Al-I_Ce/blog.atom', { key: 'lichess:blog' }],
  ['https://lichess.org/@/Lichess/blog.atom', { key: 'lichess:blog' }],
  ['http://lichess.org/@/alice/blog.atom', { key: 'lichess:blog' }],
  ['https://lichess.org/blog.atom', { key: 'lichess:blog' }],
  ['https://lichess.org/blog/community.atom', { key: 'lichess:community' }],
  ['https://lichess.org/blog/community.atom?lang=de', { key: 'lichess:community' }],
  ['https://lichess.org/blog/community.atom?lang=tk', { key: 'lichess:community' }],
  ['https://lichess.org/blog/community.atom?lang=pt-BR', { key: 'lichess:community' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.lichess.org/@/alice/blog.atom', { key: 'lichess:blog' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://lichess.org/@/alice/blog.atom', 'http://lichess.org/@/alice/blog.atom'],
  ['https://lichess.org/@/Lichess/blog.atom', 'https://lichess.org/@/Lichess/blog.atom'],
  ['https://lichess.org/blog.atom', 'https://lichess.org/@/Lichess/blog.atom'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.lichess.org/@/alice/blog.atom', 'https://lichess.org/@/alice/blog.atom'],
]

describe('lichess', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(lichess, [value, expected], false)
    })

    it('should return undefined for a community feed under a code that names no language', () => {
      const value = 'https://lichess.org/blog/community.atom?lang=xx'

      expect(lichess.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a community feed under a language name', () => {
      const value = 'https://lichess.org/blog/community.atom?lang=french'

      expect(lichess.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a community feed under a language prefix', () => {
      const value = 'https://lichess.org/fr/blog/community.atom'

      expect(lichess.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the site updates feed', () => {
      const value = 'https://lichess.org/feed.atom'

      expect(lichess.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user blog page', () => {
      const value = 'https://lichess.org/@/alice/blog'

      expect(lichess.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a community blog page', () => {
      const value = 'https://lichess.org/de/blog/community'

      expect(lichess.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a profile page', () => {
      const value = 'https://lichess.org/@/alice'

      expect(lichess.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a blog feed on another host', () => {
      const value = 'https://example.com/@/alice/blog.atom'

      expect(lichess.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an invalid URL', () => {
      const value = 'not a url'

      expect(lichess.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(lichess, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the blog feed of a user', () => {
      const value = { username: 'alice' }
      const expected = 'https://lichess.org/@/alice/blog.atom'

      expect(lichess.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should build the official blog feed as the blog of the user Lichess', () => {
      const value = {}
      const expected = 'https://lichess.org/@/Lichess/blog.atom'

      expect(lichess.getFeedUrl('blog', { values: value, variant: 'official' })).toBe(expected)
    })

    it('should build the official blog feed and not the blog of a user passed with it', () => {
      const value = { username: 'alice' }
      const expected = 'https://lichess.org/@/Lichess/blog.atom'

      expect(lichess.getFeedUrl('blog', { values: value, variant: 'official' })).toBe(expected)
    })

    it('should build the official blog feed when no user is given', () => {
      const expected = 'https://lichess.org/@/Lichess/blog.atom'

      expect(lichess.getFeedUrl('blog')).toBe(expected)
    })

    it('should keep the case of a username', () => {
      const value = { username: 'Al-I_Ce' }
      const expected = 'https://lichess.org/@/Al-I_Ce/blog.atom'

      expect(lichess.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should build the community feed', () => {
      const value = {}
      const expected = 'https://lichess.org/blog/community.atom'

      expect(lichess.getFeedUrl('community', { values: value })).toBe(expected)
    })

    it('should build the community feed of a language', () => {
      const value = { language: 'de' }
      const expected = 'https://lichess.org/blog/community.atom?lang=de'

      expect(lichess.getFeedUrl('community', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the community feed of a language with its hint', () => {
      const value = { language: 'de' }
      const expected: FeedEntry = {
        uri: 'https://lichess.org/blog/community.atom?lang=de',
        hint: { key: 'lichess:community' },
      }

      expect(lichess.getFeedEntry('community', { values: value })).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(lichess, [value, expected], false)
    })

    it('should keep a language community feed already on its main URL', () => {
      const value = 'https://lichess.org/blog/community.atom?lang=de'

      expect(lichess.getMainFeedUrl(value)).toBe(value)
    })

    it('should return undefined for a community feed under a code that names no language', () => {
      const value = 'https://lichess.org/blog/community.atom?lang=xx'

      expect(lichess.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a user blog page', () => {
      const value = 'https://lichess.org/@/alice/blog'

      expect(lichess.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a blog feed on another host', () => {
      const value = 'https://example.com/@/alice/blog.atom'

      expect(lichess.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(lichess, [value, expected], true)
      })
    })
  })
})
