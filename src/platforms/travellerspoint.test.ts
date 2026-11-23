import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase, FeedMainUrlCase } from './cases.js'
import { travellerspoint } from './travellerspoint.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://alicetravels.travellerspoint.com/atom.xml', { key: 'travellerspoint:posts' }],
  ['http://alicetravels.travellerspoint.com/atom.xml', { key: 'travellerspoint:posts' }],
  ['https://alicetravels.travellerspoint.com/rss.xml', { key: 'travellerspoint:posts' }],
  ['http://alicetravels.travellerspoint.com/rss.xml', { key: 'travellerspoint:posts' }],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://alicetravels.travellerspoint.com/rss.xml',
    'https://alicetravels.travellerspoint.com/atom.xml',
  ],
  [
    'http://alicetravels.travellerspoint.com/rss.xml',
    'http://alicetravels.travellerspoint.com/atom.xml',
  ],
]

const feedLeftAloneUrls = [
  'https://alicetravels.travellerspoint.com/atom.xml',
  'http://alicetravels.travellerspoint.com/atom.xml',
  'https://alicetravels.travellerspoint.com/426/',
  'https://www.travellerspoint.com/rss.xml',
]

describe('travellerspoint', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(travellerspoint.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a blog page', () => {
      const value = 'https://alicetravels.travellerspoint.com/426/'

      expect(travellerspoint.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another feed file', () => {
      const value = 'https://alicetravels.travellerspoint.com/feed.xml'

      expect(travellerspoint.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the site host', () => {
      const value = 'https://www.travellerspoint.com/atom.xml'

      expect(travellerspoint.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the apex domain', () => {
      const value = 'https://travellerspoint.com/atom.xml'

      expect(travellerspoint.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on the www subdomain of a blog', () => {
      const value = 'https://www.alicetravels.travellerspoint.com/atom.xml'

      expect(travellerspoint.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed on a nested subdomain', () => {
      const value = 'https://blog.alicetravels.travellerspoint.com/atom.xml'

      expect(travellerspoint.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://alicetravels.example.com/atom.xml'

      expect(travellerspoint.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the posts feed of the blog a page is on', () => {
      const value = 'https://alicetravels.travellerspoint.com/426/'
      const expected = 'https://alicetravels.travellerspoint.com/atom.xml'
      const pageFeeds = travellerspoint.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should keep the scheme of an http blog', () => {
      const value = 'http://alicetravels.travellerspoint.com/'
      const expected = 'http://alicetravels.travellerspoint.com/atom.xml'
      const pageFeeds = travellerspoint.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('posts')).toBe(expected)
    })

    it('should return undefined for the posts feed without a page', () => {
      expect(travellerspoint.feeds.getFeedUrl('posts')).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the posts feed at atom.xml and at rss.xml', () => {
      const value = 'https://alicetravels.travellerspoint.com/426/'
      const expected: FeedEntry = {
        uri: [
          'https://alicetravels.travellerspoint.com/atom.xml',
          'https://alicetravels.travellerspoint.com/rss.xml',
        ],
        hint: { key: 'travellerspoint:posts' },
      }
      const pageFeeds = travellerspoint.feeds.forUrl(value)

      expect(pageFeeds?.getFeedSpellings('posts')).toEqual(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(getMainFeedUrl(value, [travellerspoint])).toBe(expected)
    })

    it.each(feedLeftAloneUrls)('should return undefined for %s', (value) => {
      expect(getMainFeedUrl(value, [travellerspoint])).toBeUndefined()
    })
  })
})
