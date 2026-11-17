import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { steam } from './steam.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://steamcommunity.com/games/594570/rss', { key: 'steam:community-news' }],
  ['https://store.steampowered.com/feeds/daily_deals.xml', { key: 'steam:daily-deals' }],
  ['https://steamcommunity.com/groups/Valve/rss', { key: 'steam:group' }],
  ['https://store.steampowered.com/feeds/news/group/4145017', { key: 'steam:group-news' }],
  ['https://store.steampowered.com/feeds/newreleases.xml', { key: 'steam:new-releases' }],
  ['https://store.steampowered.com/feeds/news/app/730/', { key: 'steam:news' }],
  ['https://store.steampowered.com/feeds/news/collection/steam', { key: 'steam:news-collection' }],
  [
    'https://store.steampowered.com/feeds/weeklytopsellers.xml',
    { key: 'steam:weekly-top-sellers' },
  ],
]

describe('steam', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(steam.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a word in place of the app id', () => {
      const value = 'https://store.steampowered.com/feeds/news/app/example/'

      expect(steam.feeds.getFeedHint(value)).toBeUndefined()
    })
  })
})
