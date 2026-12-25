import { describe, expect, it } from 'bun:test'
import { podcloud } from './podcloud.js'

describe('podcloud', () => {
  describe('getFeedUrl', () => {
    it('should build the podcast feed of a show page on podcloud.fr', () => {
      const value = 'https://podcloud.fr/podcast/alice'
      const values = podcloud.pages.readUrl(value)?.values
      const expected = 'https://alice.lepodcast.fr/rss'

      expect(podcloud.feeds.getFeedUrl('podcast', { values })).toBe(expected)
    })
  })
})
