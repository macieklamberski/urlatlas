import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { laget } from './laget.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://www.laget.se/89ers/Home/NewsRss', { key: 'laget:news' }],
]

describe('laget', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(laget.getFeedHint(value)).toEqual(expected)
    })
  })
})
