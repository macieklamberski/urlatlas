import { describe, expect, it } from 'bun:test'
import type { FeedEntry, FeedHint } from '../types.js'
import { getMainFeedUrl } from '../utils/feeds.js'
import type { FeedClaimCase } from './cases.js'
import { stackExchange } from './stackExchange.js'

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://askubuntu.com/feeds/tag/shadow', { key: 'stackexchange:tag' }],
  ['https://stackoverflow.com/feeds/tag/javascript?sort=newest', { key: 'stackexchange:tag' }],
  ['https://stackoverflow.com/feeds/tag/c%23', { key: 'stackexchange:tag' }],
  ['https://stackoverflow.com/feeds/tag?tagnames=javascript', { key: 'stackexchange:tag' }],
  ['https://stackoverflow.com/feeds/tag?tagnames=c%2B%2B', { key: 'stackexchange:tag' }],
  [
    'https://stackoverflow.com/feeds/tag?sort=newest&tagnames=javascript',
    { key: 'stackexchange:tag' },
  ],
  ['https://askubuntu.com/feeds/question/282319', { key: 'stackexchange:question' }],
  ['https://ru.meta.stackoverflow.com/feeds/question/12345', { key: 'stackexchange:question' }],
  ['https://askubuntu.com/feeds/user/1193941', { key: 'stackexchange:user' }],
  ['https://music.meta.stackexchange.com/feeds/user/12345', { key: 'stackexchange:user' }],
  [
    'https://chat.stackexchange.com/feeds/rooms/starred/12345',
    { key: 'stackexchange:chat-starred' },
  ],
  [
    'http://chat.stackexchange.com/feeds/rooms/starred/12345',
    { key: 'stackexchange:chat-starred' },
  ],
  ['https://area51.stackexchange.com/feeds/proposal/12345', { key: 'stackexchange:proposal' }],
  [
    'https://stackexchange.com/feeds/tagsets/12345/example?sort=newest',
    { key: 'stackexchange:tagset' },
  ],
  ['https://stackoverflow.com/feeds/collectives/aws', { key: 'stackexchange:collective' }],
  ['https://askubuntu.com/feeds', { key: 'stackexchange:newest' }],
  ['https://stackexchange.com/feeds', { key: 'stackexchange:newest' }],
  ['https://meta.stackoverflow.com/feeds', { key: 'stackexchange:newest' }],
  ['https://music.meta.stackexchange.com/feeds', { key: 'stackexchange:newest' }],
  ['https://apple.stackexchange.com/feeds/week', { key: 'stackexchange:newest' }],
  ['http://apple.stackexchange.com/feeds/week/', { key: 'stackexchange:newest' }],
  ['https://apple.stackexchange.com/feeds/month', { key: 'stackexchange:newest' }],
]

describe('stackExchange', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expect(stackExchange.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for the site feed on a nested subdomain', () => {
      const value = 'https://chat.music.meta.stackexchange.com/feeds'

      expect(stackExchange.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed below a user feed', () => {
      const value = 'https://askubuntu.com/feeds/user/93023/responses'

      expect(stackExchange.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a question page', () => {
      const value = 'https://askubuntu.com/questions/282319'

      expect(stackExchange.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/feeds'

      expect(stackExchange.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a question feed of an id that is not digits', () => {
      const value = 'https://stackoverflow.com/feeds/question/ask'

      expect(stackExchange.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a user feed of an id that is not digits', () => {
      const value = 'https://stackoverflow.com/feeds/user/alice'

      expect(stackExchange.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return the newest hint for the weekly feed of the network host', () => {
      const value = 'https://stackexchange.com/feeds/week'
      const expected: FeedHint = { key: 'stackexchange:newest' }

      expect(stackExchange.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return the tag set hint for the network host with www', () => {
      const value = 'https://www.stackexchange.com/feeds/tagsets/12345/example'
      const expected: FeedHint = { key: 'stackexchange:tagset' }

      expect(stackExchange.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a user feed on the network host', () => {
      const value = 'https://stackexchange.com/feeds/user/12345'

      expect(stackExchange.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a tag feed on the network host with www', () => {
      const value = 'https://www.stackexchange.com/feeds/tag/javascript'

      expect(stackExchange.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getFeedUrl', () => {
    it('should build the feed of a tag', () => {
      const value = {
        scheme: 'https',
        host: 'askubuntu.com',
        tag: 'shadow',
      }
      const expected = 'https://askubuntu.com/feeds/tag/shadow'

      expect(stackExchange.feeds.getFeedUrl('tag', value)).toBe(expected)
    })

    it('should build the sorted feed of a tag', () => {
      const value = {
        scheme: 'https',
        host: 'stackoverflow.com',
        tag: 'javascript',
        sort: 'newest',
      }
      const expected = 'https://stackoverflow.com/feeds/tag/javascript?sort=newest'

      expect(stackExchange.feeds.getFeedUrl('tag', value)).toBe(expected)
    })

    it('should encode a hash in a tag', () => {
      const value = {
        scheme: 'https',
        host: 'stackoverflow.com',
        tag: 'c#',
      }
      const expected = 'https://stackoverflow.com/feeds/tag/c%23'

      expect(stackExchange.feeds.getFeedUrl('tag', value)).toBe(expected)
    })

    it('should return undefined for the tag feed without a tag', () => {
      const value = {
        scheme: 'https',
        host: 'stackoverflow.com',
      }

      expect(stackExchange.feeds.getFeedUrl('tag', value)).toBeUndefined()
    })

    it('should build the feed of a question', () => {
      const value = {
        scheme: 'https',
        host: 'askubuntu.com',
        questionId: '282319',
      }
      const expected = 'https://askubuntu.com/feeds/question/282319'

      expect(stackExchange.feeds.getFeedUrl('question', value)).toBe(expected)
    })

    it('should build the feed of a user', () => {
      const value = {
        scheme: 'https',
        host: 'askubuntu.com',
        userId: '1193941',
      }
      const expected = 'https://askubuntu.com/feeds/user/1193941'

      expect(stackExchange.feeds.getFeedUrl('user', value)).toBe(expected)
    })

    it('should build the starred messages feed of a chat room', () => {
      const value = {
        scheme: 'https',
        host: 'chat.stackexchange.com',
        roomId: '12345',
      }
      const expected = 'https://chat.stackexchange.com/feeds/rooms/starred/12345'

      expect(stackExchange.feeds.getFeedUrl('chat-starred', value)).toBe(expected)
    })

    it('should build the feed of an Area 51 proposal', () => {
      const value = {
        scheme: 'https',
        host: 'area51.stackexchange.com',
        proposalId: '12345',
      }
      const expected = 'https://area51.stackexchange.com/feeds/proposal/12345'

      expect(stackExchange.feeds.getFeedUrl('proposal', value)).toBe(expected)
    })

    it('should build the feed of a network tag set', () => {
      const value = {
        scheme: 'https',
        host: 'stackexchange.com',
        tagsetId: '12345',
        name: 'example',
      }
      const expected = 'https://stackexchange.com/feeds/tagsets/12345/example'

      expect(stackExchange.feeds.getFeedUrl('tagset', value)).toBe(expected)
    })

    it('should build the feed of a collective', () => {
      const value = {
        scheme: 'https',
        host: 'stackoverflow.com',
        collective: 'aws',
      }
      const expected = 'https://stackoverflow.com/feeds/collectives/aws'

      expect(stackExchange.feeds.getFeedUrl('collective', value)).toBe(expected)
    })

    it('should build the newest questions feed', () => {
      const value = {
        scheme: 'https',
        host: 'askubuntu.com',
      }
      const expected = 'https://askubuntu.com/feeds'

      expect(stackExchange.feeds.getFeedUrl('newest', value)).toBe(expected)
    })

    it('should return undefined for the newest questions feed without a host', () => {
      const value = {}

      expect(stackExchange.feeds.getFeedUrl('newest', value)).toBeUndefined()
    })

    it('should return undefined for the question feed of an id that is not digits', () => {
      const value = {
        scheme: 'https',
        host: 'stackoverflow.com',
        questionId: 'ask',
      }

      expect(stackExchange.feeds.getFeedUrl('question', value)).toBeUndefined()
    })

    it('should return undefined for the user feed of an id that is not digits', () => {
      const value = {
        scheme: 'https',
        host: 'stackoverflow.com',
        userId: 'alice',
      }

      expect(stackExchange.feeds.getFeedUrl('user', value)).toBeUndefined()
    })
  })

  describe('getFeedSpellings', () => {
    it('should return the tag feed by path and by the tagnames query', () => {
      const value = {
        scheme: 'https',
        host: 'stackoverflow.com',
        tag: 'javascript',
      }
      const expected: FeedEntry = {
        uri: [
          'https://stackoverflow.com/feeds/tag/javascript',
          'https://stackoverflow.com/feeds/tag?tagnames=javascript',
        ],
        hint: { key: 'stackexchange:tag' },
      }

      expect(stackExchange.feeds.getFeedSpellings('tag', value)).toEqual(expected)
    })
  })

  describe('forUrl', () => {
    it('should build the tag feed on the host of a tag page', () => {
      const value = 'https://stackoverflow.com/questions/tagged/javascript?sort=active'
      const params = {
        tag: 'javascript',
        sort: 'active',
      }
      const expected = 'https://stackoverflow.com/feeds/tag/javascript?sort=active'
      const pageFeeds = stackExchange.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('tag', params)).toBe(expected)
    })

    it('should build the newest questions feed under the scheme of an http page', () => {
      const value = 'http://apple.stackexchange.com/questions/12345'
      const expected = 'http://apple.stackexchange.com/feeds'
      const pageFeeds = stackExchange.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('newest')).toBe(expected)
    })

    it('should build the newest questions feed on the network host', () => {
      const value = 'https://www.stackexchange.com/'
      const expected = 'https://www.stackexchange.com/feeds'
      const pageFeeds = stackExchange.feeds.forUrl(value)

      expect(pageFeeds?.getFeedUrl('newest')).toBe(expected)
    })
  })

  describe('getMainFeedUrl', () => {
    it('should write a tag feed by the tagnames query as its main URL', () => {
      const value = 'https://stackoverflow.com/feeds/tag?tagnames=javascript'
      const expected = 'https://stackoverflow.com/feeds/tag/javascript'

      expect(getMainFeedUrl(value, [stackExchange])).toBe(expected)
    })

    it('should return undefined for a tag feed already on its main URL', () => {
      const value = 'https://askubuntu.com/feeds/tag/shadow'

      expect(getMainFeedUrl(value, [stackExchange])).toBeUndefined()
    })

    it('should return undefined for a sorted tag feed', () => {
      const value = 'https://stackoverflow.com/feeds/tag/javascript?sort=newest'

      expect(getMainFeedUrl(value, [stackExchange])).toBeUndefined()
    })

    it('should return undefined for the weekly feed, which is its own main URL', () => {
      const value = 'https://apple.stackexchange.com/feeds/week'

      expect(getMainFeedUrl(value, [stackExchange])).toBeUndefined()
    })

    it('should return undefined for another host', () => {
      const value = 'https://example.com/feeds/tag?tagnames=javascript'

      expect(getMainFeedUrl(value, [stackExchange])).toBeUndefined()
    })

    it('should return undefined for the network feed, which is its own main URL', () => {
      const value = 'https://stackexchange.com/feeds'

      expect(getMainFeedUrl(value, [stackExchange])).toBeUndefined()
    })

    it('should return undefined for a tag feed by the tagnames query on the network host', () => {
      const value = 'https://stackexchange.com/feeds/tag?tagnames=javascript'

      expect(getMainFeedUrl(value, [stackExchange])).toBeUndefined()
    })
  })
})
