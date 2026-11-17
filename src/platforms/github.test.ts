import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { github } from './github.js'

const claimedCases: Array<[string, FeedHint]> = [
  ['https://github.com/macieklamberski.atom', { key: 'github:activity' }],
  [
    'https://github.com/macieklamberski/feedscout/commits/main.atom',
    { key: 'github:branch-commits' },
  ],
  ['https://github.com/macieklamberski/feedscout/commits.atom', { key: 'github:commits' }],
  [
    'https://github.com/vercel/next.js/discussions/categories/help.atom',
    { key: 'github:discussion-category' },
  ],
  ['https://github.com/vercel/next.js/discussions.atom', { key: 'github:discussions' }],
  [
    'https://github.com/macieklamberski/feedscout/commits/main/package.json.atom',
    { key: 'github:file-history' },
  ],
  [
    'https://github.com/macieklamberski.private.atom?token=0123456789abcdef0123456789abcdef',
    { key: 'github:private-activity' },
  ],
  ['https://github.com/macieklamberski/feedscout/releases.atom', { key: 'github:releases' }],
  ['https://github.com/macieklamberski/feedscout/tags.atom', { key: 'github:tags' }],
  ['https://github.com/microsoft/vscode/wiki.atom', { key: 'github:wiki' }],
]

describe('github', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(github.feeds.getFeedHint(value)).toEqual(expected)
    })
  })
})
