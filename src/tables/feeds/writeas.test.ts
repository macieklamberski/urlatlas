import { describe, expect, it } from 'bun:test'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { writeas } from './writeas.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://write.as/quietquill/feed/', { key: 'writeas:blog' }],
  ['http://write.as/quietquill/feed/', { key: 'writeas:blog' }],
  ['https://write.as/carol/tag:mindset/feed/', { key: 'writeas:tag' }],
  ['https://read.write.as/feed/', { key: 'writeas:reader' }],
  ['https://write.as/bob/tag:s%C3%B6dermalm/feed/', { key: 'writeas:tag' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://www.write.as/quietquill/feed/', { key: 'writeas:blog' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['http://write.as/quietquill/feed/', 'http://write.as/quietquill/feed/'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://www.write.as/quietquill/feed/', 'https://write.as/quietquill/feed/'],
]

const feedLeftAloneUrls = [
  'https://write.as/quietquill/feed',
  'https://write.as/quietquill/feed',
  'https://write.as/quietquill',
  'https://example.com/quietquill/feed/',
]

describe('writeas', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(writeas, [value, expected], false)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://write.as/quietquill'

      expect(writeas.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag page', () => {
      const value = 'https://write.as/carol/tag:mindset'

      expect(writeas.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path below a post', () => {
      const value = 'https://write.as/quietquill/a-quiet-morning/feed/'

      expect(writeas.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a file in place of the username', () => {
      const value = 'https://write.as/robots.txt/feed/'

      expect(writeas.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag feed under a file in place of the username', () => {
      const value = 'https://write.as/robots.txt/tag:mindset/feed/'

      expect(writeas.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path with no blog above it', () => {
      const value = 'https://write.as/feed/'

      expect(writeas.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed path on another host', () => {
      const value = 'https://example.com/quietquill/feed/'

      expect(writeas.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(writeas, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a blog', () => {
      const value = { username: 'quietquill' }
      const expected = 'https://write.as/quietquill/feed/'

      expect(writeas.getFeedUrl('blog', { values: value })).toBe(expected)
    })

    it('should build the feed of a tag', () => {
      const value = {
        username: 'carol',
        tag: 'mindset',
      }
      const expected = 'https://write.as/carol/tag:mindset/feed/'

      expect(writeas.getFeedUrl('tag', { values: value })).toBe(expected)
    })

    it('should build the reader feed', () => {
      const expected = 'https://read.write.as/feed/'

      expect(writeas.getFeedUrl('reader')).toBe(expected)
    })

    it('should return undefined for the blog feed of a file in place of the username', () => {
      const value = { username: 'robots.txt' }

      expect(writeas.getFeedUrl('blog', { values: value })).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(writeas, [value, expected], false)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(writeas.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a file in place of the username', () => {
      const value = 'http://www.write.as/robots.txt/feed/'

      expect(writeas.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(writeas, [value, expected], true)
      })
    })
  })
})
