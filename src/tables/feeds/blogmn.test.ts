import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import { blogmn } from './blogmn.js'

type BlogmnKey = Parameters<typeof blogmn.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://borgotsoi.blogmn.net/feeds/posts/', { key: 'blogmn:posts' }],
  ['https://borgotsoi.blogmn.net/rss/', { key: 'blogmn:posts' }],
  ['https://borgotsoi.blogmn.net/feeds/comments/', { key: 'blogmn:comments' }],
  ['https://www.blogmn.net/feeds/posts/', { key: 'blogmn:all-posts' }],
  ['https://www.blogmn.net/rss/', { key: 'blogmn:all-posts' }],
]

const edgeFeedClaimCases: Array<FeedClaimCase> = [
  ['https://borgotsoi.blogmn.net/rss', { key: 'blogmn:posts' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://borgotsoi.blogmn.net/rss/', 'https://borgotsoi.blogmn.net/feeds/posts/'],
  ['https://www.blogmn.net/rss/', 'https://www.blogmn.net/feeds/posts/'],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://borgotsoi.blogmn.net/rss', 'https://borgotsoi.blogmn.net/feeds/posts/'],
  ['https://blogmn.net/rss/', 'https://www.blogmn.net/feeds/posts/'],
]

const feedBuildCases: Array<[BlogmnKey, UrlValues, string]> = [
  ['posts', { host: 'borgotsoi.blogmn.net' }, 'https://borgotsoi.blogmn.net/feeds/posts/'],
  ['comments', { host: 'borgotsoi.blogmn.net' }, 'https://borgotsoi.blogmn.net/feeds/comments/'],
  ['all-posts', {}, 'https://www.blogmn.net/feeds/posts/'],
]

describe('blogmn', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(blogmn, [value, expected], false)
    })

    it('should return undefined for the comments of the whole site', () => {
      const value = 'https://www.blogmn.net/feeds/comments/'

      expect(blogmn.getFeedHint(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedClaimCases)('should return the hint of %s', (value, expected) => {
        expectFeedHint(blogmn, [value, expected], true)
      })
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(blogmn, [value, expected], false)
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
        expectMainFeedUrl(blogmn, [value, expected], true)
      })
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed', (key, value, expected) => {
      expect(blogmn.getFeedUrl(key, { values: value })).toBe(expected)
    })
  })
})
