import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { reddit as redditPlatform } from '../platforms/reddit.js'
import { reddit } from './reddit.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://embed.reddit.com/r/UFOs/comments/1ud4vfe/',
    'post',
    { subreddit: 'UFOs', postId: '1ud4vfe' },
  ],
  [
    'https://www.reddit.com/r/pics/comments/dq4m1v/my_garden/',
    'post',
    {
      scheme: 'https',
      host: 'www.reddit.com',
      subreddit: 'pics',
      postId: 'dq4m1v',
      slug: 'my_garden',
    },
  ],
  [
    'https://www.redditmedia.com/r/Birdwatching/comments/1x9y8z7/heron_at_dawn/?embed=true',
    'post',
    {
      scheme: 'https',
      host: 'www.redditmedia.com',
      subreddit: 'Birdwatching',
      postId: '1x9y8z7',
      slug: 'heron_at_dawn',
    },
  ],
  [
    'https://embed.reddit.com/user/60MWPodcast/comments/g8z4uw/',
    'post',
    { username: '60MWPodcast', postId: 'g8z4uw' },
  ],
  [
    'https://www.reddit.com/u/photo_poster/comments/hj7k2p/a_long_exposure_test/',
    'post',
    {
      scheme: 'https',
      host: 'www.reddit.com',
      username: 'photo_poster',
      postId: 'hj7k2p',
      slug: 'a_long_exposure_test',
    },
  ],
  [
    'https://embed.reddit.com/r/AskReddit/comments/7to7sv/comment/dte5keg/',
    'comment',
    { subreddit: 'AskReddit', postId: '7to7sv', commentId: 'dte5keg' },
  ],
  [
    'https://www.reddit.com/r/AskSample/comments/mn5r3t/what_is_this/dxyz123/',
    'comment',
    {
      scheme: 'https',
      host: 'www.reddit.com',
      subreddit: 'AskSample',
      postId: 'mn5r3t',
      slug: 'what_is_this',
      commentId: 'dxyz123',
    },
  ],
  [
    'https://old.reddit.com/u/photo_poster/comments/hj7k2p/comment/dxyz123/',
    'comment',
    {
      scheme: 'https',
      host: 'old.reddit.com',
      username: 'photo_poster',
      postId: 'hj7k2p',
      commentId: 'dxyz123',
    },
  ],
  ['https://embed.reddit.com/r/UFOs/', 'subreddit', { subreddit: 'UFOs' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://www.reddit.com/r/pics',
    'subreddit',
    { scheme: 'https', host: 'www.reddit.com', subreddit: 'pics' },
  ],
  [
    'https://embed.reddit.com/r/UFOs/comments/1ud4vfe',
    'post',
    { subreddit: 'UFOs', postId: '1ud4vfe' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.reddit.com/r/pics/wiki/index/',
  'https://www.reddit.com/r/pics/comments/',
  'https://www.reddit.com/x/pics/comments/dq4m1v/my_garden/',
  'https://www.reddit.com/user/photo_poster/',
  'https://g.redditmedia.com/f1cqmjhrnoshoediji58x/poster.jpg',
  'https://reddit.com.evil.test/r/pics/comments/dq4m1v/my_garden/',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.redditmedia.com/r/Birdwatching/comments/1x9y8z7/heron_at_dawn/?ref_source=embed&ref=share&embed=true',
    'https://embed.reddit.com/r/Birdwatching/comments/1x9y8z7/',
  ],
  [
    'https://www.reddit.com/r/AskReddit/comments/7to7sv/some_slug/dte5keg/',
    'https://embed.reddit.com/r/AskReddit/comments/7to7sv/comment/dte5keg/',
  ],
  [
    'https://www.reddit.com/u/photo_poster/comments/hj7k2p/a_long_exposure_test/',
    'https://embed.reddit.com/user/photo_poster/comments/hj7k2p/',
  ],
  [
    'https://reddit.com/r/pics%2F..%2Fadmin/comments/dq4m1v/my_garden/',
    'https://embed.reddit.com/r/pics%2F..%2Fadmin/comments/dq4m1v/',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://www.reddit.com/r/pics', 'https://embed.reddit.com/r/pics/'],
]

describe('reddit', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(reddit, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(reddit.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(reddit, [value, expected], false)
  })

  it('should build the player of a post from the values of its page', () => {
    const value = redditPlatform.pages.readUrl(
      'https://www.reddit.com/r/pics/comments/dq4m1v/my_garden/',
    )
    const expected = 'https://embed.reddit.com/r/pics/comments/dq4m1v/'

    expect(reddit.buildUrl('post', value?.values)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(reddit, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(reddit, [value, expected], true)
    })
  })
})
