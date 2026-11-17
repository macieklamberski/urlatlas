import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { soundon } from './soundon.js'

const claimedCases: Array<[string, FeedHint]> = [
  [
    'https://feeds.soundon.fm/podcasts/954689a5-3096-43a4-a80b-7810b219cef3.xml',
    { key: 'soundon:podcast' },
  ],
]

describe('soundon', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(soundon.feeds.getFeedHint(value)).toEqual(expected)
    })
  })
})
