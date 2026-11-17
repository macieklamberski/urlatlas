import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { observable } from './observable.js'

const claimedCases: Array<[string, FeedHint]> = [
  [
    'https://api.observablehq.com/collection/@observablehq/visualization.rss',
    { key: 'observable:collection' },
  ],
  ['https://api.observablehq.com/documents/@mbostock.rss', { key: 'observable:notebooks' }],
  ['https://api.observablehq.com/documents/public.rss', { key: 'observable:recent' }],
  ['https://api.observablehq.com/documents/trending.rss', { key: 'observable:trending' }],
]

describe('observable', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(observable.feeds.getFeedHint(value)).toEqual(expected)
    })
  })
})
