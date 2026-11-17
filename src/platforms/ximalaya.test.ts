import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { ximalaya } from './ximalaya.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://www.ximalaya.com/album/203355.xml', { key: 'ximalaya:album' }],
]

describe('ximalaya', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(ximalaya.feeds.getFeedHint(value)).toEqual(expected)
    })
  })
})
