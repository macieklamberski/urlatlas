import { describe, expect, it } from 'bun:test'
import type { FeedFormat, FeedHint } from '../types.js'
import { getMainFeedUrl, getMainSiteUrl } from '../utils/feeds.js'
import { blogger } from './blogger.js'
import type { FeedMainUrlCase, PlayerCase, PlayerMainUrlCase } from './cases.js'
import { expectMainFeedUrl, expectMainUrl, expectRead } from './cases.js'

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'http://www.blogger.com/feeds/123/posts/default',
    'https://www.blogger.com/feeds/123/posts/default',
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
    'https://www.blogger.com/feeds/123/posts/default?redirect=false',
  ],
  [
    'http://www.blogger.com/feeds/123/posts/default?orderby=updated',
    'https://www.blogger.com/feeds/123/posts/default?orderby=updated',
  ],
  [
    'http://www.blogger.com/feeds/123/posts/default?start-index=10&max-results=5',
    'https://www.blogger.com/feeds/123/posts/default?max-results=5&start-index=10',
  ],
  [
    'http://www.blogger.com/feeds/123/posts/default?updated-min=2024-01-01&published-min=2024-01-01&updated-max=2024-12-31&published-max=2024-12-31',
    'https://www.blogger.com/feeds/123/posts/default?published-min=2024-01-01&published-max=2024-12-31&updated-min=2024-01-01&updated-max=2024-12-31',
  ],
  [
    'http://www.blogger.com/feeds/123/posts/default/-/tech',
    'https://www.blogger.com/feeds/123/posts/default/-/tech',
  ],
  [
    'http://www.blogger.com/feeds/123/comments/default',
    'https://www.blogger.com/feeds/123/comments/default',
  ],
]

const edgeFeedMainUrlCases: Array<FeedMainUrlCase> = [
  [
    'https://blogger.com/feeds/123/posts/default',
    'https://www.blogger.com/feeds/123/posts/default',
  ],
]

const playerCases: Array<PlayerCase> = [
  [
    'https://www.blogger.com/video.g?token=AD6v5dxaK-0dyVnYxCt3oGjoNO3WgoKrZrRNNSMVBAIKqL4sJ-vlSXAng8_-f_6u3fsWxDnDf5URw1eInCS8yiNfxg',
    'video',
    {
      token:
        'AD6v5dxaK-0dyVnYxCt3oGjoNO3WgoKrZrRNNSMVBAIKqL4sJ-vlSXAng8_-f_6u3fsWxDnDf5URw1eInCS8yiNfxg',
    },
  ],
  [
    'https://draft.blogger.com/video.g?token=AD6v5dxaK-0dyVnYxCt3oGjoNO3WgoKrZrRNNSMVBAIKqL4sJ-vlSXAng8_-f_6u3fsWxDnDf5URw1eInCS8yiNfxg',
    'video',
    {
      host: 'draft.blogger.com',
      token:
        'AD6v5dxaK-0dyVnYxCt3oGjoNO3WgoKrZrRNNSMVBAIKqL4sJ-vlSXAng8_-f_6u3fsWxDnDf5URw1eInCS8yiNfxg',
      scheme: 'https',
    },
  ],
  [
    'https://blogger.com/video.g?token=AD6v5dxaK-0dyVnYxCt3oGjoNO3WgoKrZrRNNSMVBAIKqL4sJ-vlSXAng8_-f_6u3fsWxDnDf5URw1eInCS8yiNfxg',
    'video',
    {
      host: 'blogger.com',
      token:
        'AD6v5dxaK-0dyVnYxCt3oGjoNO3WgoKrZrRNNSMVBAIKqL4sJ-vlSXAng8_-f_6u3fsWxDnDf5URw1eInCS8yiNfxg',
      scheme: 'https',
    },
  ],
  ['https://www.blogger.com/video.g?token=AD6v%26x', 'video', { token: 'AD6v&x' }],
]

const refusedPlayerValues: Array<string> = [
  'https://www.blogger.com/video.g?token=',
  'https://www.blogger.com/video.g',
  'https://www.blogger.com/blogger.g?blogID=123',
  'https://www.blogger.com/share-post.g?token=AD6v5dxaK-0dyVnYxCt3oGjoNO3WgoKrZrRNNSMVBAIKqL4sJ-vlSXAng8_-f_6u3fsWxDnDf5URw1eInCS8yiNfxg',
  'https://beta.blogger.com/video.g?token=AD6v5dxaK-0dyVnYxCt3oGjoNO3WgoKrZrRNNSMVBAIKqL4sJ-vlSXAng8_-f_6u3fsWxDnDf5URw1eInCS8yiNfxg',
  'https://example.com/video.g?token=AD6v5dxaK-0dyVnYxCt3oGjoNO3WgoKrZrRNNSMVBAIKqL4sJ-vlSXAng8_-f_6u3fsWxDnDf5URw1eInCS8yiNfxg',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://draft.blogger.com/video.g?token=AD6v5dxaK-0dyVnYxCt3oGjoNO3WgoKrZrRNNSMVBAIKqL4sJ-vlSXAng8_-f_6u3fsWxDnDf5URw1eInCS8yiNfxg',
    'https://www.blogger.com/video.g?token=AD6v5dxaK-0dyVnYxCt3oGjoNO3WgoKrZrRNNSMVBAIKqL4sJ-vlSXAng8_-f_6u3fsWxDnDf5URw1eInCS8yiNfxg',
  ],
  [
    'http://blogger.com/video.g?token=AD6v5dxaK-0dyVnYxCt3oGjoNO3WgoKrZrRNNSMVBAIKqL4sJ-vlSXAng8_-f_6u3fsWxDnDf5URw1eInCS8yiNfxg',
    'https://www.blogger.com/video.g?token=AD6v5dxaK-0dyVnYxCt3oGjoNO3WgoKrZrRNNSMVBAIKqL4sJ-vlSXAng8_-f_6u3fsWxDnDf5URw1eInCS8yiNfxg',
  ],
  [
    'https://www.blogger.com/video.g?token=AD6v%26x',
    'https://www.blogger.com/video.g?token=AD6v%26x',
  ],
]

describe('blogger', () => {
  describe('readUrl', () => {
    it('should read the atom row when a parameter is named with a leading question mark', () => {
      const value = 'https://www.blogger.com/feeds/123/posts/default?alt=atom&?alt=rss'
      const expected: FeedFormat = 'atom'
      const format = blogger.feeds.readUrl(value)?.row.format

      expect(format).toBe(expected)
    })

    it('should return undefined for a default alt beside alt=rss', () => {
      const value = 'https://www.blogger.com/feeds/123/posts/default?alt=atom&alt=rss'

      expect(blogger.feeds.readUrl(value)).toBeUndefined()
    })
  })

  describe('getMainSiteUrl', () => {
    it('should write a page of the site on its main host and scheme', () => {
      const value = 'http://blogger.com/about'
      const expected = 'https://www.blogger.com/about'

      expect(getMainSiteUrl(value, [blogger])).toBe(expected)
    })
  })

  describe('getFeedHint', () => {
    it('should return the hint of a feed under a blog id', () => {
      const value = 'https://www.blogger.com/feeds/123/posts/default'
      const expected: FeedHint = { key: 'blogger:feed', format: 'atom' }

      expect(blogger.feeds.getFeedHint(value)).toEqual(expected)
    })

    it('should return undefined for a default alt beside alt=rss', () => {
      const value = 'https://www.blogger.com/feeds/123/posts/default?alt=atom&alt=rss'

      expect(blogger.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an alt no row lists', () => {
      const value = 'https://www.blogger.com/feeds/123/posts/default?alt=rss2'

      expect(blogger.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for an alt no row lists under an escaped name', () => {
      const value = 'https://www.blogger.com/feeds/123/posts/default?%61lt=rss2'

      expect(blogger.feeds.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a page of the site', () => {
      const value = 'https://www.blogger.com/about'

      expect(blogger.feeds.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainFeedUrl(blogger, [value, expected], false)
    })

    it('should return undefined for an alt no row lists', () => {
      const value = 'https://www.blogger.com/feeds/123/posts/default?alt=rss2'

      expect(getMainFeedUrl(value, [blogger])).toBeUndefined()
    })

    it('should return undefined for an alt no row lists under an escaped name', () => {
      const value = 'https://www.blogger.com/feeds/123/posts/default?%61lt=rss2'

      expect(getMainFeedUrl(value, [blogger])).toBeUndefined()
    })

    it('should return undefined for the JSON output of a feed', () => {
      const value = 'https://www.blogger.com/feeds/123/posts/default?alt=json'

      expect(getMainFeedUrl(value, [blogger])).toBeUndefined()
    })

    it('should return undefined for an empty alt', () => {
      const value = 'https://www.blogger.com/feeds/123/posts/default?alt='

      expect(getMainFeedUrl(value, [blogger])).toBeUndefined()
    })

    it('should return undefined for a default alt beside alt=rss', () => {
      const value = 'https://blogger.com/feeds/123/posts/default?alt=atom&alt=rss'

      expect(getMainFeedUrl(value, [blogger])).toBeUndefined()
    })

    it('should leave a parameter whose name starts with a question mark as it is', () => {
      const value = 'https://www.blogger.com/feeds/123/posts/default?alt=atom&?alt=rss'
      const expected = 'https://www.blogger.com/feeds/123/posts/default'

      expect(getMainFeedUrl(value, [blogger])).toBe(expected)
    })

    it('should drop a default alt followed by a space', () => {
      const value = 'https://www.blogger.com/feeds/123/posts/default?alt=atom '
      const expected = 'https://www.blogger.com/feeds/123/posts/default'

      expect(getMainFeedUrl(value, [blogger])).toBe(expected)
    })

    it('should return undefined for a URL with credentials and a default alt', () => {
      const value = 'https://alice:secret@www.blogger.com/feeds/123/posts/default?alt=atom'

      expect(getMainFeedUrl(value, [blogger])).toBeUndefined()
    })

    it('should keep  in the fragment alone', () => {
      const value = 'https://www.blogger.com/feeds/123/posts/default#?alt=atom'

      expect(getMainFeedUrl(value, [blogger])).toBe(value)
    })

    it('should drop the empty pairs a default alt leaves behind', () => {
      const value = 'https://www.blogger.com/feeds/123/posts/default?&alt=atom&'
      const expected = 'https://www.blogger.com/feeds/123/posts/default'

      expect(getMainFeedUrl(value, [blogger])).toBe(expected)
    })

    it('should return undefined for a main URL in another letter case with a default alt', () => {
      const value = 'https://www.blogger.com/Feeds/123/posts/default?alt=atom'

      expect(getMainFeedUrl(value, [blogger])).toBeUndefined()
    })

    describe('edge spellings', () => {
      it.each(edgeFeedMainUrlCases)('should write %s as its main URL', (value, expected) => {
        expectMainFeedUrl(blogger, [value, expected], true)
      })
    })
  })

  describe('embeds', () => {
    it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(blogger.embeds, [value, key, params], false)
    })

    it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
      expect(blogger.embeds.readUrl(value)).toBeUndefined()
    })

    it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(blogger.embeds, [value, expected], false)
    })
  })
})
