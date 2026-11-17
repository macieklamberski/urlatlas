import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { gcsWeb } from './gcsWeb.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://upwork.gcs-web.com/rss/events.xml', { key: 'gcs-web:events' }],
  ['https://upwork.gcs-web.com/rss/news-releases.xml', { key: 'gcs-web:news-releases' }],
  ['https://upwork.gcs-web.com/rss/sec-filings.xml', { key: 'gcs-web:sec-filings' }],
]

describe('gcsWeb', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(gcsWeb.feeds.getFeedHint(value)).toEqual(expected)
    })
  })
})
