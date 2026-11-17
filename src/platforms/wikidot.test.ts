import { describe, expect, it } from 'bun:test'
import type { FeedHint } from '../types.js'
import { wikidot } from './wikidot.js'

const claimedCases: Array<[string, FeedHint]> = [
  [
    'https://0-eetstoornissen-0.wikidot.com/feed/forum/cp-126694.xml',
    { key: 'wikidot:forum-category-posts' },
  ],
  [
    'https://0-eetstoornissen-0.wikidot.com/feed/forum/ct-126694.xml',
    { key: 'wikidot:forum-category-threads' },
  ],
  [
    'https://0-eetstoornissen-0.wikidot.com/feed/forum/t-300450.xml',
    { key: 'wikidot:forum-thread' },
  ],
  ['https://epla.wikidot.com/feed/front/start/news.xml', { key: 'wikidot:front-forum' }],
  ['https://wmui.wikidot.com/feed/page/comments-3094202.xml', { key: 'wikidot:page-comments' }],
  [
    'https://conceptspace.wikidot.com/feed/pages/category/blog/t/ConceptSpace+blog+feed',
    { key: 'wikidot:pages' },
  ],
]

describe('wikidot', () => {
  describe('getFeedHint', () => {
    it.each(claimedCases)('should return the hint of %s', (value, expected) => {
      expect(wikidot.feeds.getFeedHint(value)).toEqual(expected)
    })
  })
})
