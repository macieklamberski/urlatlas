import { describe, expect, it } from 'bun:test'
import type { PageCase } from './cases.js'
import { expectRead } from './cases.js'
import { docusaurus } from './docusaurus.js'

type FeedReadCase = [
  url: string,
  format: 'rss' | 'atom' | 'json',
  variant: 'v1' | undefined,
  base: Array<string> | undefined,
]

const feedReadCases: Array<FeedReadCase> = [
  ['https://example.com/blog/rss.xml', 'rss', undefined, ['blog']],
  ['https://example.com/blog/atom.xml', 'atom', undefined, ['blog']],
  ['https://example.com/blog/feed.json', 'json', undefined, ['blog']],
  ['https://example.com/blog/feed.xml', 'rss', 'v1', ['blog']],
  ['https://example.com/rss.xml', 'rss', undefined, undefined],
  ['https://example.com/docs/changelog/rss.xml', 'rss', undefined, ['docs', 'changelog']],
]

const pageCases: Array<PageCase> = [
  [
    'https://example.com/assets/css/styles.4b1f2c3d.css',
    'asset',
    { hash: '4b1f2c3d', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/docs/fr/assets/js/main.4b1f2c3d.js',
    'asset',
    { hash: '4b1f2c3d', scheme: 'https', host: 'example.com', base: ['docs', 'fr'] },
  ],
  [
    'https://example.com/docs/assets/js/runtime~main.4b1f2c3d.js',
    'asset',
    { hash: '4b1f2c3d', scheme: 'https', host: 'example.com', base: ['docs'] },
  ],
  ['https://example.com/', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/docs/intro', 'site', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/blog/rss.xml', 'site', { scheme: 'https', host: 'example.com' }],
]

describe('docusaurus', () => {
  describe('getFeedHint', () => {
    it('should return undefined for a feed URL, which names no platform', () => {
      expect(docusaurus.feeds.getFeedHint('https://example.com/blog/rss.xml')).toBeUndefined()
    })
  })

  describe('readUrl', () => {
    it.each(feedReadCases)(
      'should read %s as a blog feed on any host',
      (value, format, variant, base) => {
        const feed = docusaurus.feeds.readUrl(value, { isAnyHost: true })

        expect(feed?.key).toBe('blog')
        expect(feed?.row.format).toBe(format)
        expect(feed?.row.variant).toBe(variant)
        expect(feed?.values.base).toEqual(base)
      },
    )
  })

  describe('getFeedUrl', () => {
    const values = {
      scheme: 'https',
      host: 'example.com',
      base: ['docs', 'changelog'],
    }

    it('should build the RSS feed under a blog root', () => {
      const expected = 'https://example.com/docs/changelog/rss.xml'

      expect(docusaurus.feeds.getFeedUrl('blog', { values, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed under a blog root', () => {
      const expected = 'https://example.com/docs/changelog/atom.xml'

      expect(docusaurus.feeds.getFeedUrl('blog', { values, format: 'atom' })).toBe(expected)
    })

    it('should build the JSON feed under a blog root', () => {
      const expected = 'https://example.com/docs/changelog/feed.json'

      expect(docusaurus.feeds.getFeedUrl('blog', { values, format: 'json' })).toBe(expected)
    })

    it('should build the RSS feed of Docusaurus 1', () => {
      const expected = 'https://example.com/docs/changelog/feed.xml'
      const feedUrl = docusaurus.feeds.getFeedUrl('blog', { values, format: 'rss', variant: 'v1' })

      expect(feedUrl).toBe(expected)
    })

    it('should build the feed of the default blog route under a site root', () => {
      const value = {
        scheme: 'https',
        host: 'example.com',
        base: ['docs'],
      }
      const expected = 'https://example.com/docs/blog/atom.xml'

      const feedUrl = docusaurus.feeds.getFeedUrl('blog', {
        values: value,
        format: 'atom',
        variant: 'default-route',
      })

      expect(feedUrl).toBe(expected)
    })
  })

  describe('pages', () => {
    it.each(pageCases)('should read %s as the %s page on any host', (value, key, params) => {
      expectRead(docusaurus.pages, [value, key, params], false, { isAnyHost: true })
    })

    it('should read a capitalized route word', () => {
      const value = 'https://example.com/docs/Assets/js/main.4b1f2c3d.js'
      const page = docusaurus.pages.readUrl(value, { isAnyHost: true })

      expect(page?.key).toBe('asset')
      expect(page?.isLenientMatch).toBe(true)
    })
  })
})
