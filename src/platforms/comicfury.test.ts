import { describe, expect, it } from 'bun:test'
import { comicfury } from './comicfury.js'

describe('comicfury', () => {
  describe('getFeedUrl', () => {
    it('should build the comic feed from a profile page that writes its own scheme', () => {
      const value = 'https://comicfury.com/comicprofile.php?url=selcouth'
      const expected = 'https://selcouth.thecomicseries.com/rss'
      const page = comicfury.pages.readUrl(value)

      expect(comicfury.feeds.getFeedUrl('comic', { values: page?.values })).toBe(expected)
    })
  })
})
