import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { x } from './x.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://platform.twitter.com/embed/Tweet.html?id=1593251129147920386',
    'post',
    { id: '1593251129147920386' },
  ],
  [
    'https://platform.twitter.com/embed/Tweet.html?dnt=true&id=1593251129147920386&theme=dark',
    'post',
    { id: '1593251129147920386' },
  ],
  [
    'https://platform.x.com/embed/Tweet.html?id=1593251129147920386',
    'post',
    { id: '1593251129147920386' },
  ],
  [
    'https://platform.twitter.com/embed/index.html?dnt=true&embedId=twitter-widget-0&frame=false&id=1593251129147920386&lang=en&theme=light&width=550px',
    'post',
    { id: '1593251129147920386' },
  ],
  [
    'https://twitter.com/mattarderne/status/1593251129147920386?ref_src=twsrc%5Etfw',
    'post',
    { scheme: 'https', host: 'twitter.com', handle: 'mattarderne', id: '1593251129147920386' },
  ],
  [
    'https://x.com/mattarderne/status/1593251129147920386',
    'post',
    { scheme: 'https', host: 'x.com', handle: 'mattarderne', id: '1593251129147920386' },
  ],
  [
    'https://mobile.twitter.com/mattarderne/status/1593251129147920386',
    'post',
    {
      scheme: 'https',
      host: 'mobile.twitter.com',
      handle: 'mattarderne',
      id: '1593251129147920386',
    },
  ],
  [
    'https://twitter.com/mattarderne/statuses/1593251129147920386',
    'post',
    { scheme: 'https', host: 'twitter.com', handle: 'mattarderne', id: '1593251129147920386' },
  ],
  [
    'https://x.com/TheEllenShow/status/440322224407314432/photo/1',
    'post',
    { scheme: 'https', host: 'x.com', handle: 'TheEllenShow', id: '440322224407314432' },
  ],
  [
    'https://twitter.com/mattarderne/status/1593251129147920386/video/1',
    'post',
    { scheme: 'https', host: 'twitter.com', handle: 'mattarderne', id: '1593251129147920386' },
  ],
  [
    'https://x.com/i/status/1593251129147920386',
    'post',
    { scheme: 'https', host: 'x.com', handle: 'i', id: '1593251129147920386' },
  ],
  [
    'https://x.com/statuses/1593251129147920386',
    'post',
    { scheme: 'https', host: 'x.com', id: '1593251129147920386' },
  ],
  [
    'https://x.com/i/web/status/1593251129147920386',
    'post',
    { scheme: 'https', host: 'x.com', id: '1593251129147920386' },
  ],
  [
    'https://twitter.com/i/videos/tweet/1593251129147920386',
    'post',
    { scheme: 'https', host: 'twitter.com', id: '1593251129147920386' },
  ],
  [
    'https://twitter.com/i/videos/1593251129147920386',
    'post',
    { scheme: 'https', host: 'twitter.com', id: '1593251129147920386' },
  ],
  [
    'https://twitter.com/i/cards/tfw/v1/1593251129147920386',
    'post',
    { scheme: 'https', host: 'twitter.com', version: 'v1', id: '1593251129147920386' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://platform.twitter.com/embed/Tweet.html?dnt=true&amp;id=1593251129147920386',
    'post',
    { id: '1593251129147920386' },
  ],
  [
    'https://www.twitter.com/mattarderne/status/1593251129147920386/',
    'post',
    { scheme: 'https', host: 'twitter.com', handle: 'mattarderne', id: '1593251129147920386' },
  ],
  [
    'https://twitter.com/mattarderne/STATUS/1593251129147920386',
    'post',
    { scheme: 'https', host: 'twitter.com', handle: 'mattarderne', id: '1593251129147920386' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://platform.twitter.com/embed/Tweet.html?id=not-a-status',
  'https://platform.twitter.com/embed/Tweet.html?id=../x',
  'https://platform.twitter.com/widgets.js',
  'https://x.com/i/status/not-a-status',
  'https://x.com/a%2Fb/status/..%2Fx',
  'https://twitter.com/x/user/status/1593251129147920386',
  'https://x.com/TheEllenShow/status/not-a-status/photo/1',
  'https://twitter.com/pkafka',
  'https://x.com/search?q=feeds',
  'https://x.com/hashtag/feeds',
  'https://x.com/',
  'https://vxtwitter.com/mattarderne/status/1593251129147920386',
  'https://twitter.com.evil.test/mattarderne/status/1593251129147920386',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://platform.x.com/embed/index.html?dnt=true&id=1593251129147920386&lang=en',
    'https://platform.twitter.com/embed/Tweet.html?id=1593251129147920386',
  ],
  [
    'https://twitter.com/contactvvr/status/1593251129147920386?s=21&t=m04JJ6S9U_GO3CbafNotrQ',
    'https://platform.twitter.com/embed/Tweet.html?id=1593251129147920386',
  ],
  [
    'http://mobile.twitter.com/mattarderne/status/1593251129147920386',
    'https://platform.twitter.com/embed/Tweet.html?id=1593251129147920386',
  ],
  [
    'https://twitter.com/i/cards/tfw/v1/1593251129147920386',
    'https://platform.twitter.com/embed/Tweet.html?id=1593251129147920386',
  ],
  [
    'https://twitter.com/TheEllenShow/status/440322224407314432/photo/1',
    'https://platform.twitter.com/embed/Tweet.html?id=440322224407314432',
  ],
  [
    'https://x.com/mattarderne/status/1593251129147920386/video/1?s=20',
    'https://platform.twitter.com/embed/Tweet.html?id=1593251129147920386',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://platform.twitter.com/embed/Tweet.html?dnt=true&amp;id=1593251129147920386',
    'https://platform.twitter.com/embed/Tweet.html?id=1593251129147920386',
  ],
  [
    'https://www.x.com/mattarderne/status/1593251129147920386/',
    'https://platform.twitter.com/embed/Tweet.html?id=1593251129147920386',
  ],
]

describe('x', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(x, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(x.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(x, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(x, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(x, [value, expected], true)
    })
  })
})
