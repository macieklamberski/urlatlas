import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { internetArchive } from './internetArchive.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://archive.org/bookmarks/despond?output=rss', { key: 'internet-archive:bookmarks' }],
  [
    'https://archive.org/services/collection-rss.php?collection=oldtimeradio',
    { key: 'internet-archive:collection' },
  ],
  [
    'https://archive.org/iathreads/posts-display-new.php?forum=prelinger&mode=rss',
    { key: 'internet-archive:forum' },
  ],
  [
    'https://archive.org/services/collection-rss.php?mediatype=etree',
    { key: 'internet-archive:mediatype' },
  ],
  [
    'https://archive.org/services/collection-rss.php?query=subject%3Atrance',
    { key: 'internet-archive:search' },
  ],
]

describe('internetArchive', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(internetArchive.feeds.getFeedHint(value)).toEqual(expected)
    })
  })
})
