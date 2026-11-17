import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { alloforum } from './alloforum.js'

const claimedCases: Array<[string, FeedHint]> = [
  [
    'https://mondeavicole.alloforum.com/derniers-sujets-pigeons-c460.xml',
    { key: 'alloforum:category' },
  ],
  ['https://humaniterouge.alloforum.com/derniers-sujets.xml', { key: 'alloforum:latest-topics' }],
  [
    'https://mondeavicole.alloforum.com/derniers-sujets-reptiles-autres-nacs-c512-tortues-s173.xml',
    { key: 'alloforum:subcategory' },
  ],
]

describe('alloforum', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(alloforum.feeds.getFeedHint(value)).toEqual(expected)
    })
  })
})
