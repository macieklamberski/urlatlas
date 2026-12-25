import { describe, expect, it } from 'bun:test'
import type { FeedMainUrlCase } from '../../platforms/cases.js'
import { expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedHint } from '../../types.js'
import { blogger } from './blogger.js'

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'http://www.blogger.com/feeds/123/posts/default',
    'http://www.blogger.com/feeds/123/posts/default',
  ],
  [
    'https://beta.blogger.com/feeds/123/456/comments/default',
    'https://www.blogger.com/feeds/123/456/comments/default',
  ],
  [
    'https://www.blogger.com/feeds/123/posts/default?alt=atom',
    'https://www.blogger.com/feeds/123/posts/default',
  ],
  [
    'https://www.blogger.com/feeds/123/posts/default?alt=atom&max-results=5#top',
    'https://www.blogger.com/feeds/123/posts/default?max-results=5#top',
  ],
  [
    'https://www.blogger.com/feeds/123/posts/default?category=tech&v=2',
    'https://www.blogger.com/feeds/123/posts/default?category=tech',
  ],
  [
    'https://www.blogger.com/feeds/123/posts/default?path=/2020/01/post.html&v=2',
    'https://www.blogger.com/feeds/123/posts/default?path=/2020/01/post.html',
  ],
  [
    'http://www.blogger.com/feeds/123/posts/default?redirect=false',
    'http://www.blogger.com/feeds/123/posts/default?redirect=false',
  ],
  [
    'http://www.blogger.com/feeds/123/posts/default?orderby=updated',
    'http://www.blogger.com/feeds/123/posts/default?orderby=updated',
  ],
  [
    'http://www.blogger.com/feeds/123/posts/default?start-index=10&max-results=5',
    'http://www.blogger.com/feeds/123/posts/default?max-results=5&start-index=10',
  ],
  [
    'http://www.blogger.com/feeds/123/posts/default?updated-min=2024-01-01&published-min=2024-01-01&updated-max=2024-12-31&published-max=2024-12-31',
    'http://www.blogger.com/feeds/123/posts/default?published-min=2024-01-01&published-max=2024-12-31&updated-min=2024-01-01&updated-max=2024-12-31',
  ],
  [
    'http://www.blogger.com/feeds/123/posts/default/-/tech',
    'http://www.blogger.com/feeds/123/posts/default/-/tech',
  ],
  [
    'http://www.blogger.com/feeds/123/comments/default',
    'http://www.blogger.com/feeds/123/comments/default',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://blogger.com/feeds/123/posts/default',
    'https://www.blogger.com/feeds/123/posts/default',
  ],
]

describe('blogger', () => {
  describe('getFeedHint', () => {
    it('should return the hint of a feed under a blog id', () => {
      const value = 'https://www.blogger.com/feeds/123/posts/default'
      const expected: FeedHint = { key: 'blogger:feed', format: 'atom' }

      expect(blogger.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for an alt no row lists', () => {
      const value = 'https://www.blogger.com/feeds/123/posts/default?alt=rss2'

      expect(blogger.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a page of the site', () => {
      const value = 'https://www.blogger.com/about'

      expect(blogger.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(blogger, [value, expected], false)
    })

    it('should return undefined for an alt no row lists', () => {
      const value = 'https://www.blogger.com/feeds/123/posts/default?alt=rss2'

      expect(blogger.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for the JSON output of a feed', () => {
      const value = 'https://www.blogger.com/feeds/123/posts/default?alt=json'

      expect(blogger.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for an empty alt', () => {
      const value = 'https://www.blogger.com/feeds/123/posts/default?alt='

      expect(blogger.getMainFeedUrl(value)).toBeUndefined()
    })

    it('should return undefined for a main URL in another letter case with a default alt', () => {
      const value = 'https://www.blogger.com/Feeds/123/posts/default?alt=atom'

      expect(blogger.getMainFeedUrl(value)).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(blogger, [value, expected], true)
      })
    })
  })
})
