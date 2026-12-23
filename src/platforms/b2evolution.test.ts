import { describe, expect, it } from 'bun:test'
import type { UrlMainOptions } from 'urlmason'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import { b2evolution } from './b2evolution.js'
import type { FeedClaimCase, FeedMainUrlCase } from './cases.js'

const feedValues: Array<string> = [
  'https://example.com/index.php?blog=2&tempskin=_rss2',
  'https://example.com/blog/?tempskin=_atom',
  'https://example.com/index.php?blog=2&tempskin=_rss2&disp=comments',
  'https://example.com/index.php?blog=2&tempskin=_rss2&disp=comments&p=914',
]

const anyHostHintCases: Array<FeedClaimCase> = [
  [
    'https://example.com/index.php?blog=2&tempskin=_rss2',
    { key: 'b2evolution:posts', format: 'rss' },
  ],
  ['https://example.com/blog/?tempskin=_atom', { key: 'b2evolution:posts', format: 'atom' }],
  [
    'https://example.com/index.php?tempskin=_rss2&disp=comments',
    { key: 'b2evolution:comments', format: 'rss' },
  ],
  [
    'https://example.com/index.php?tempskin=_atom&disp=comments',
    { key: 'b2evolution:comments', format: 'atom' },
  ],
  [
    'https://example.com/index.php?tempskin=_rss2&disp=comments&p=914',
    { key: 'b2evolution:post-comments', format: 'rss' },
  ],
  [
    'https://example.com/index.php?tempskin=_atom&disp=comments&p=914',
    { key: 'b2evolution:post-comments', format: 'atom' },
  ],
  [
    'https://example.com/index.php?tempskin=_rss2&p=914',
    { key: 'b2evolution:posts', format: 'rss' },
  ],
  ['https://example.com/index.php?tempskin=_rss', { key: 'b2evolution:posts', format: 'rss' }],
  ['https://example.com/index.php?tempskin=_rdf', { key: 'b2evolution:posts', format: 'rdf' }],
  [
    'https://example.com/index.php?tempskin=_rss&disp=comments',
    { key: 'b2evolution:comments', format: 'rss' },
  ],
  [
    'https://example.com/index.php?tempskin=_rdf&disp=comments',
    { key: 'b2evolution:comments', format: 'rdf' },
  ],
  [
    'https://example.com/index.php?tempskin=_rss&disp=comments&p=914',
    { key: 'b2evolution:post-comments', format: 'rss' },
  ],
  [
    'https://example.com/index.php?tempskin=_rdf&disp=comments&p=914',
    { key: 'b2evolution:post-comments', format: 'rdf' },
  ],
  [
    'https://example.com/index.php?tempskin=_rss2&disp=single&p=914',
    { key: 'b2evolution:posts', format: 'rss' },
  ],
]

const anyHostMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://example.com/index.php?blog=2&tempskin=x&tempskin=_rss2',
    'https://example.com/index.php?tempskin=_rss2&blog=2',
  ],
  [
    'https://example.com/blog/?disp=comments&tempskin=_atom',
    'https://example.com/blog/?tempskin=_atom&disp=comments',
  ],
  [
    'https://example.com/index.php?p=914&disp=comments&tempskin=_rss2',
    'https://example.com/index.php?tempskin=_rss2&disp=comments&p=914',
  ],
  [
    'https://example.com/index.php?p=914&disp=comments&tempskin=_atom',
    'https://example.com/index.php?tempskin=_atom&disp=comments&p=914',
  ],
  [
    'https://example.com/blog/?p=914&disp=comments&tempskin=_atom',
    'https://example.com/blog/?tempskin=_atom&disp=comments&p=914',
  ],
  ['https://example.com/?p=914&tempskin=_rss2', 'https://example.com/?tempskin=_rss2&p=914'],
  [
    'https://example.com/index.php?blog=2&p=914&tempskin=_rss2',
    'https://example.com/index.php?tempskin=_rss2&blog=2&p=914',
  ],
  [
    'https://example.com/index.php?blog=2&tempskin=_rss',
    'https://example.com/index.php?tempskin=_rss&blog=2',
  ],
  [
    'https://example.com/index.php?blog=2&tempskin=_rss&disp=comments',
    'https://example.com/index.php?tempskin=_rss&disp=comments&blog=2',
  ],
  [
    'https://example.com/index.php?blog=2&tempskin=_rss&disp=comments&p=914',
    'https://example.com/index.php?tempskin=_rss&disp=comments&p=914&blog=2',
  ],
  [
    'https://example.com/blog/?blog=2&tempskin=_rss',
    'https://example.com/blog/?tempskin=_rss&blog=2',
  ],
  [
    'https://example.com/blog/?blog=2&tempskin=_rss&disp=comments',
    'https://example.com/blog/?tempskin=_rss&disp=comments&blog=2',
  ],
  [
    'https://example.com/blog/?blog=2&tempskin=_rss&disp=comments&p=914',
    'https://example.com/blog/?tempskin=_rss&disp=comments&p=914&blog=2',
  ],
  [
    'https://example.com/index.php?blog=2&tempskin=_rdf',
    'https://example.com/index.php?tempskin=_rdf&blog=2',
  ],
  [
    'https://example.com/index.php?blog=2&tempskin=_rdf&disp=comments',
    'https://example.com/index.php?tempskin=_rdf&disp=comments&blog=2',
  ],
  [
    'https://example.com/index.php?blog=2&tempskin=_rdf&disp=comments&p=914',
    'https://example.com/index.php?tempskin=_rdf&disp=comments&p=914&blog=2',
  ],
  [
    'https://example.com/blog/?blog=2&tempskin=_rdf',
    'https://example.com/blog/?tempskin=_rdf&blog=2',
  ],
  [
    'https://example.com/blog/?blog=2&tempskin=_rdf&disp=comments',
    'https://example.com/blog/?tempskin=_rdf&disp=comments&blog=2',
  ],
  [
    'https://example.com/blog/?blog=2&tempskin=_rdf&disp=comments&p=914',
    'https://example.com/blog/?tempskin=_rdf&disp=comments&p=914&blog=2',
  ],
  [
    'https://example.com/index.php?p=914&disp=single&tempskin=_rss2',
    'https://example.com/index.php?tempskin=_rss2&p=914&disp=single',
  ],
]

const nonFeedValues: Array<string> = [
  'https://example.com/',
  'https://example.com/a-page',
  'https://example.com/index.php?blog=2',
]

describe('b2evolution', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(b2evolution.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('on any host', () => {
    it.each(anyHostHintCases)('should return the hint of %s', (value, expected) => {
      expect(b2evolution.feeds.getFeedHint(value, { isAnyHost: true })).toEqual(expected)
    })

    it.each(anyHostMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expect(b2evolution.feeds.getMainFeedUrl(value, { isAnyHost: true })).toBe(expected)
    })

    it.each(nonFeedValues)('should return no hint for %s', (value) => {
      expect(b2evolution.feeds.getFeedHint(value, { isAnyHost: true })).toBeUndefined()
    })

    it.each(nonFeedValues)('should return no main URL for %s', (value) => {
      expect(b2evolution.feeds.getMainFeedUrl(value, { isAnyHost: true })).toBeUndefined()
    })

    it('should write the main URL in the strict encoding a caller asks for', () => {
      const value =
        'https://example.com/?tempskin=_rss2&redirect_to=https%3A%2F%2Fexample.org%2Findex.php%3Fblog%3D5%26c%3D1'
      const options: UrlMainOptions = { isAnyHost: true, encoding: 'strict' }

      expect(b2evolution.feeds.getMainFeedUrl(value, options)).toBe(value)
    })
  })

  describe('getFeedUrl', () => {
    it('should build the RSS posts feed of a blog under its script and query', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blogs'],
        script: 'index.php',
        query: { blog: '3' },
      }
      const expected = 'https://example.com/blogs/index.php?tempskin=_rss2&blog=3'

      expect(b2evolution.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom posts feed of a blog under its script and query', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blogs'],
        script: 'index.php',
        query: { blog: '3' },
      }
      const expected = 'https://example.com/blogs/index.php?tempskin=_atom&blog=3'

      expect(b2evolution.feeds.getFeedUrl('posts', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build the RSS comments feed of a blog under its script and query', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blogs'],
        script: 'index.php',
        query: { blog: '3' },
      }
      const expected = 'https://example.com/blogs/index.php?tempskin=_rss2&disp=comments&blog=3'

      expect(b2evolution.feeds.getFeedUrl('comments', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should build the Atom comments feed of a blog under its script and query', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blogs'],
        script: 'index.php',
        query: { blog: '3' },
      }
      const expected = 'https://example.com/blogs/index.php?tempskin=_atom&disp=comments&blog=3'

      expect(b2evolution.feeds.getFeedUrl('comments', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build the posts feed of a blog whose link ends in a slash', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['news'],
      }
      const expected = 'https://example.com/news/?tempskin=_rss2'

      expect(b2evolution.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the comments feed of a blog whose link ends in a slash', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['news'],
      }
      const expected = 'https://example.com/news/?tempskin=_atom&disp=comments'

      expect(b2evolution.feeds.getFeedUrl('comments', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build the posts feed of a blog named by its path behind the script', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blogs', 'index.php', 'a-blog'],
      }
      const expected = 'https://example.com/blogs/index.php/a-blog/?tempskin=_rss2'

      expect(b2evolution.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should build the posts feed of a blog at the root of its domain', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        query: { blog: '2' },
      }
      const expected = 'https://example.com/?tempskin=_rss2&blog=2'

      expect(b2evolution.feeds.getFeedUrl('posts', { values: value, format: 'rss' })).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
        script: 'index.php',
        query: { blog: '2' },
      }
      const expected = 'http://example.org/index.php?tempskin=_atom&blog=2'

      expect(b2evolution.feeds.getFeedUrl('posts', { values: value, format: 'atom' })).toBe(
        expected,
      )
    })

    it('should build the comments feed of a post under its script and query', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        script: 'index.php',
        postId: '914',
        query: { blog: '2' },
      }
      const expected = 'https://example.com/index.php?tempskin=_rss2&disp=comments&p=914&blog=2'

      expect(b2evolution.feeds.getFeedUrl('post-comments', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should build the RSS 0.92 posts feed of a blog by its variant', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        script: 'index.php',
        query: { blog: '2' },
      }
      const expected = 'https://example.com/index.php?tempskin=_rss&blog=2'
      const feedUrl = b2evolution.feeds.getFeedUrl('posts', {
        values: value,
        format: 'rss',
        variant: 'rss092',
      })

      expect(feedUrl).toBe(expected)
    })

    it('should build the comments feed of a post whose link ends in a slash', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        postId: '44',
      }
      const expected = 'https://example.com/?tempskin=_rss2&disp=comments&p=44'

      expect(b2evolution.feeds.getFeedUrl('post-comments', { values: value, format: 'rss' })).toBe(
        expected,
      )
    })

    it('should return undefined for the comments feed of a post whose id is not digits', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        script: 'index.php',
        postId: 'a-post',
      }
      const feedUrl = b2evolution.feeds.getFeedUrl('post-comments', {
        values: value,
        format: 'rss',
      })

      expect(feedUrl).toBeUndefined()
    })
  })

  describe('getFeedEntry', () => {
    it('should return the Atom posts feed of a blog with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blogs'],
        script: 'index.php',
        query: { blog: '3' },
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/blogs/index.php?tempskin=_atom&blog=3',
        hint: { key: 'b2evolution:posts', format: 'atom' },
      }

      expect(b2evolution.feeds.getFeedEntry('posts', { values: value, format: 'atom' })).toEqual(
        expected,
      )
    })

    it('should return the RSS comments feed of a blog with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['blogs'],
        script: 'index.php',
        query: { blog: '3' },
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/blogs/index.php?tempskin=_rss2&disp=comments&blog=3',
        hint: { key: 'b2evolution:comments', format: 'rss' },
      }

      expect(b2evolution.feeds.getFeedEntry('comments', { values: value, format: 'rss' })).toEqual(
        expected,
      )
    })
  })

  describe('readUrl', () => {
    it('should read the last skin of a link that names it twice', () => {
      const value = 'https://example.com/index.php?blog=2&tempskin=x&tempskin=_rss2'
      const feed = b2evolution.feeds.readUrl(value, { isAnyHost: true })
      const expected = {
        scheme: 'https',
        host: 'example.com',
        script: 'index.php',
        query: { blog: '2' },
      }

      expect(feed?.key).toBe('posts')
      expect(feed?.values).toEqual(expected)
    })

    it('should read the last list of a link that names it twice', () => {
      const value = 'https://example.com/index.php?blog=2&disp=posts&tempskin=_rss2&disp=comments'
      const feed = b2evolution.feeds.readUrl(value, { isAnyHost: true })

      expect(feed?.key).toBe('comments')
    })

    it('should keep the post of a posts feed narrowed to one post in the query', () => {
      const value = 'https://example.com/index.php?tempskin=_rss2&p=914'
      const feed = b2evolution.feeds.readUrl(value, { isAnyHost: true })
      const expected = {
        scheme: 'https',
        host: 'example.com',
        script: 'index.php',
        query: { p: '914' },
      }

      expect(feed?.key).toBe('posts')
      expect(feed?.values).toEqual(expected)
    })

    it('should return undefined for a link whose last skin is no feed', () => {
      const value = 'https://example.com/index.php?blog=2&tempskin=_rss2&tempskin=x'

      expect(b2evolution.feeds.readUrl(value, { isAnyHost: true })).toBeUndefined()
    })

    it('should return undefined for a link with no skin', () => {
      const value = 'https://example.com/index.php?blog=2'

      expect(b2evolution.feeds.readUrl(value, { isAnyHost: true })).toBeUndefined()
    })

    it('should read the comments feed of a blog on any host', () => {
      const value = 'https://example.com/index.php?blog=2&tempskin=_rss2&disp=comments'
      const options = { isAnyHost: true }
      const expected = {
        scheme: 'https',
        host: 'example.com',
        script: 'index.php',
        query: { blog: '2' },
      }
      const feed = b2evolution.feeds.readUrl(value, options)

      expect(feed?.key).toBe('comments')
      expect(feed?.values).toEqual(expected)
    })
    it('should read the comments feed of a post on any host', () => {
      const value = 'https://www.foolforfood.de/index.php?tempskin=_rss2&disp=comments&p=914'
      const options = { isAnyHost: true }
      const expected = {
        scheme: 'https',
        host: 'www.foolforfood.de',
        script: 'index.php',
        postId: '914',
      }
      const feed = b2evolution.feeds.readUrl(value, options)

      expect(feed?.key).toBe('post-comments')
      expect(feed?.values).toEqual(expected)
    })

    it('should read the comments feed of a post behind the query naming its blog', () => {
      const value = 'https://example.com/index.php?blog=2&tempskin=_rss2&disp=comments&p=914'
      const options = { isAnyHost: true }
      const expected = {
        scheme: 'https',
        host: 'example.com',
        script: 'index.php',
        postId: '914',
        query: { blog: '2' },
      }
      const feed = b2evolution.feeds.readUrl(value, options)

      expect(feed?.key).toBe('post-comments')
      expect(feed?.values).toEqual(expected)
    })

    it('should read the comments feed of a post on a link that ends in a slash', () => {
      const value = 'https://loobynet.co.uk/?tempskin=_rss2&disp=comments&p=44'
      const options = { isAnyHost: true }
      const expected = {
        scheme: 'https',
        host: 'loobynet.co.uk',
        postId: '44',
      }
      const feed = b2evolution.feeds.readUrl(value, options)

      expect(feed?.key).toBe('post-comments')
      expect(feed?.values).toEqual(expected)
    })

    it('should return undefined for the comments feed of a post whose id is not digits', () => {
      const value = 'https://example.com/index.php?tempskin=_rss2&disp=comments&p=abc'
      const options = { isAnyHost: true }

      expect(b2evolution.feeds.readUrl(value, options)).toBeUndefined()
    })
  })

  describe('forSite', () => {
    it('should build the posts feed under a base passed for a page', () => {
      const value = 'https://example.com/blogs/index.php/a-blog/a-post'
      const params = { base: ['blogs', 'index.php', 'a-blog'] }
      const expected = 'https://example.com/blogs/index.php/a-blog/?tempskin=_rss2'
      const pageFeeds = b2evolution.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('posts', { values: params, format: 'rss' })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for a posts feed over http', () => {
      const value = 'http://example.com/index.php?blog=2&tempskin=_rss2'

      expect(getMainFeedUrl(value, [b2evolution])).toBeUndefined()
    })
  })
})
