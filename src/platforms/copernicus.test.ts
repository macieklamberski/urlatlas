import { describe, expect, it } from 'bun:test'
import { copernicus } from './copernicus.js'

describe('copernicus', () => {
  describe('pages', () => {
    it('should build the journal feed for an article page', () => {
      const value = 'https://acp.copernicus.org/articles/21/665/2021/'
      const expected = 'https://acp.copernicus.org/xml/rss2_0.xml'
      const page = copernicus.pages.readUrl(value)

      expect(copernicus.feeds.getFeedUrl('journal', { values: page?.values })).toBe(expected)
    })

    it('should build the journal feed for an EGUsphere preprint opened without its year', () => {
      const value = 'https://egusphere.copernicus.org/preprints/egusphere-2022-1/'
      const expected = 'https://egusphere.copernicus.org/xml/rss2_0.xml'
      const page = copernicus.pages.readUrl(value)

      expect(page?.key).toBe('journal')
      expect(copernicus.feeds.getFeedUrl('journal', { values: page?.values })).toBe(expected)
    })

    it('should build the preprint feed for a preprint named by volume and page', () => {
      const value = 'https://acp.copernicus.org/preprints/14/32667/2014/'
      const expected =
        'https://acp.copernicus.org/preprints/14/32667/2014/acpd-14-32667-2014-rss2_0.xml'
      const page = copernicus.pages.readUrl(value)

      expect(copernicus.feeds.getFeedUrl('preprint', { values: page?.values })).toBe(expected)
    })
  })
})
