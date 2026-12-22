import { describe, expect, it } from 'bun:test'
import type { FeedEntry } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { EmbedMainUrlCase, PageCase } from './cases.js'
import { expectRead } from './cases.js'
import { spip } from './spip.js'

const feedValues: Array<string> = [
  'https://example.com/spip.php?page=backend',
  'https://example.com/spip.php?page=backend&id_rubrique=3',
  'https://example.com/spip.php?page=comments-rss&id_article=5',
]

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.org/spip.php?article12',
    'article',
    { id: '12', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/spip.php?rubrique3',
    'section',
    { id: '3', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/spip.php?mot7&lang=fr',
    'keyword',
    { id: '7', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/spip.php?auteur4',
    'author',
    { id: '4', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/journal/spip.php?article12',
    'article',
    { id: '12', scheme: 'https', host: 'example.org', base: ['journal'] },
  ],
  [
    'https://example.org/spip.php?page=article&id_article=12',
    'article',
    { id: '12', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/spip.php?page=rubrique&id_rubrique=3',
    'section',
    { id: '3', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/spip.php?page=mot&id_mot=7',
    'keyword',
    { id: '7', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/spip.php?page=auteur&id_auteur=4',
    'author',
    { id: '4', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/article12.html',
    'article',
    { id: '12', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/journal/rubrique3.html',
    'section',
    { id: '3', scheme: 'https', host: 'example.org', base: ['journal'] },
  ],
  ['https://example.org/mot7.html', 'keyword', { id: '7', scheme: 'https', host: 'example.org' }],
  ['https://example.org/auteur4.html', 'author', { id: '4', scheme: 'https', host: 'example.org' }],
  ['https://example.org/', 'home', { scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/Article2024',
    'home',
    { slug: 'Article2024', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/journal/',
    'home',
    { scheme: 'https', host: 'example.org', base: ['journal'] },
  ],
  [
    'https://example.org/spip.php?page=comments-rss&id_article=12',
    'article',
    { id: '12', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/spip.php?page=backend&id_rubrique=3',
    'section',
    { id: '3', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/spip.php?page=backend&id_mot=7',
    'keyword',
    { id: '7', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/spip.php?page=backend&id_auteur=4',
    'author',
    { id: '4', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/journal/spip.php?page=backend',
    'home',
    { feed: 'backend', base: ['journal'], scheme: 'https', host: 'example.org' },
  ],
  ['https://example.org/?page=backend', 'home', { scheme: 'https', host: 'example.org' }],
  ['https://example.org/?page=plan', 'home', { scheme: 'https', host: 'example.org' }],
  [
    'https://example.org/Some-Title?page=backend',
    'home',
    { slug: 'Some-Title', scheme: 'https', host: 'example.org' },
  ],
]

const edgeAnyHostPageCases: Array<PageCase> = [
  [
    'https://example.org/SPIP.php?Article12',
    'article',
    { id: '12', scheme: 'https', host: 'example.org' },
  ],
  [
    'https://example.org/spip.php?page=Article&id_article=25',
    'article',
    { id: '25', scheme: 'https', host: 'example.org' },
  ],
]

const feedPageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://example.org/spip.php?page=backend', 'https://example.org/spip.php'],
]

describe('spip', () => {
  describe('getFeedHint', () => {
    it.each(feedValues)('should return undefined for %s, which names no platform', (value) => {
      expect(spip.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the articles feed of a site under a root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
      }
      const expected = 'https://example.com/spip.php?page=backend'

      expect(spip.feeds.getFeedUrl('articles', { values: value })).toBe(expected)
    })

    it('should build the articles feed under a base', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['site'],
      }
      const expected = 'https://example.com/site/spip.php?page=backend'

      expect(spip.feeds.getFeedUrl('articles', { values: value })).toBe(expected)
    })

    it('should keep the http scheme of a site', () => {
      const value = {
        scheme: 'http',
        host: 'example.org',
      }
      const expected = 'http://example.org/spip.php?page=backend'

      expect(spip.feeds.getFeedUrl('articles', { values: value })).toBe(expected)
    })

    it('should build the comments feed of an article', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        id: '5',
      }
      const expected = 'https://example.com/spip.php?page=comments-rss&id_article=5'

      expect(spip.feeds.getFeedUrl('article-comments', { values: value })).toBe(expected)
    })

    it('should build the feed of a section', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        id: '3',
      }
      const expected = 'https://example.com/spip.php?page=backend&id_rubrique=3'

      expect(spip.feeds.getFeedUrl('section', { values: value })).toBe(expected)
    })

    it('should build the feed of a keyword', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        id: '9',
      }
      const expected = 'https://example.com/spip.php?page=backend&id_mot=9'

      expect(spip.feeds.getFeedUrl('keyword', { values: value })).toBe(expected)
    })

    it('should build the feed of an author', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        id: '2',
      }
      const expected = 'https://example.com/spip.php?page=backend&id_auteur=2'

      expect(spip.feeds.getFeedUrl('author', { values: value })).toBe(expected)
    })
  })

  describe('getFeedEntry', () => {
    it('should return the feed of a section with its hint', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        id: '3',
      }
      const expected: FeedEntry = {
        uri: 'https://example.com/spip.php?page=backend&id_rubrique=3',
        hint: { key: 'spip:section' },
      }

      expect(spip.feeds.getFeedEntry('section', { values: value })).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the articles feed at the origin of a page', () => {
      const value = 'https://example.com/spip.php?article5'
      const expected = 'https://example.com/spip.php?page=backend'
      const pageFeeds = spip.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('articles')).toBe(expected)
    })

    it('should build the articles feed under a root passed for a page', () => {
      const value = 'https://example.com/site/spip.php?article5'
      const params = {
        scheme: 'https',
        host: 'example.com',
        base: ['site'],
      }
      const expected = 'https://example.com/site/spip.php?page=backend'
      const pageFeeds = spip.feeds.forSite(value)

      expect(pageFeeds?.getFeedUrl('articles', { values: params })).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should return undefined for an articles feed over http', () => {
      const value = 'http://example.com/spip.php?page=backend'

      expect(getMainFeedUrl(value, [spip])).toBeUndefined()
    })
  })

  describe('pages', () => {
    it.each(feedPageMainUrlCases)('should write %s as the page %s', (value, expected) => {
      expect(spip.pages.getMainUrl(value, { isAnyHost: true })).toBe(expected)
    })

    it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
      expectRead(spip.pages, [value, key, params], false, { isAnyHost: true })
    })

    it('should read an article of letters as no article', () => {
      const value = 'https://example.org/spip.php?page=article&id_article=latest'
      const options = { base: [] }

      expect(spip.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a template page of another kind as no object', () => {
      const value = 'https://example.org/spip.php?page=sommaire'
      const options = { base: [] }

      expect(spip.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read a template URL without an id as no page on any host', () => {
      const value = 'https://example.org/spip.php?page=article'
      const options = { isAnyHost: true }

      expect(spip.pages.readUrl(value, options)).toBeUndefined()
    })

    it('should read the script alone as the home page at the install root', () => {
      const value = 'https://example.org/spip.php'
      const options = { isAnyHost: true }
      const expected = {
        key: 'home',
        values: { scheme: 'https', host: 'example.org' },
      }

      expect(spip.pages.readUrl(value, options)).toEqual(expect.objectContaining(expected))
    })

    it('should read a rewritten URL as the home page at the install root', () => {
      const value = 'https://example.org/Autoupdate-5739'
      const options = { isAnyHost: true }
      const expected = {
        key: 'home',
        values: { slug: 'Autoupdate-5739', scheme: 'https', host: 'example.org' },
      }

      expect(spip.pages.readUrl(value, options)).toEqual(expect.objectContaining(expected))
    })

    it('should read a rewritten URL under a folder as the home page of that folder', () => {
      const value = 'https://example.org/journal/Autoupdate-5739'
      const options = { isAnyHost: true }
      const expected = {
        key: 'home',
        values: {
          slug: 'Autoupdate-5739',
          scheme: 'https',
          host: 'example.org',
          base: ['journal'],
        },
      }

      expect(spip.pages.readUrl(value, options)).toEqual(expect.objectContaining(expected))
    })

    describe('edge spellings', () => {
      it.each(edgeAnyHostPageCases)(
        'should read %s as the %s page on any host',
        (value, key, params) => {
          expectRead(spip.pages, [value, key, params], true, { isAnyHost: true })
        },
      )
    })
  })
})
