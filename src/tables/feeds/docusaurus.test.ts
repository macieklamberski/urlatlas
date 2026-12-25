import { describe, expect, it } from 'bun:test'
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

describe('docusaurus', () => {
  describe('getFeedHint', () => {
    it('should return undefined for a feed URL, which names no platform', () => {
      expect(docusaurus.getFeedHint('https://example.com/blog/rss.xml')).toBeUndefined()
    })
  })

  describe('readUrl', () => {
    it.each(feedReadCases)(
      'should read %s as a blog feed on any host',
      (value, format, variant, base) => {
        const feed = docusaurus.readUrl(value, { isAnyHost: true })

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

      expect(docusaurus.getFeedUrl('blog', { values, format: 'rss' })).toBe(expected)
    })

    it('should build the Atom feed under a blog root', () => {
      const expected = 'https://example.com/docs/changelog/atom.xml'

      expect(docusaurus.getFeedUrl('blog', { values, format: 'atom' })).toBe(expected)
    })

    it('should build the JSON feed under a blog root', () => {
      const expected = 'https://example.com/docs/changelog/feed.json'

      expect(docusaurus.getFeedUrl('blog', { values, format: 'json' })).toBe(expected)
    })

    it('should build the RSS feed of Docusaurus 1', () => {
      const expected = 'https://example.com/docs/changelog/feed.xml'
      const feedUrl = docusaurus.getFeedUrl('blog', { values, format: 'rss', variant: 'v1' })

      expect(feedUrl).toBe(expected)
    })
  })
})
