import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { deviantart } from './deviantart.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://backend.deviantart.com/rss.xml?q=special:dd', { key: 'deviantart:daily-deviations' }],
  [
    'https://backend.deviantart.com/rss.xml?type=deviation&q=special:dd',
    { key: 'deviantart:daily-deviations' },
  ],
  [
    'https://backend.deviantart.com/rss.xml?type=deviation&q=by:yuumei+sort:time+meta:all',
    { key: 'deviantart:deviations' },
  ],
  [
    'https://backend.deviantart.com/rss.xml?type=deviation&q=favby:yuumei',
    { key: 'deviantart:favorites' },
  ],
  [
    'https://backend.deviantart.com/rss.xml?type=deviation&q=gallery:yuumei/24250483',
    { key: 'deviantart:gallery' },
  ],
  [
    'https://backend.deviantart.com/rss.xml?type=journal&q=by:yuumei',
    { key: 'deviantart:journal' },
  ],
  [
    'https://backend.deviantart.com/rss.xml?type=deviation&q=tag:landscape',
    { key: 'deviantart:tag' },
  ],
]

describe('deviantart', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(deviantart.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a second type no row of the path lists', () => {
      const value =
        'https://backend.deviantart.com/rss.xml?type=deviation&q=tag:landscape&type=journal'

      expect(deviantart.feeds.getFeedHint(value)).toBeUndefined()
    })
  })
})
