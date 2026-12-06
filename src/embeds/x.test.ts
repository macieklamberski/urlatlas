import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { x } from './x.js'

const embedCases: Array<EmbedCase> = [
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

const edgeEmbedCases: Array<EmbedCase> = [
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

const refusedEmbedValues: Array<string> = [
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

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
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

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://platform.twitter.com/embed/Tweet.html?dnt=true&amp;id=1593251129147920386',
    'https://platform.twitter.com/embed/Tweet.html?id=1593251129147920386',
  ],
  [
    'https://www.x.com/mattarderne/status/1593251129147920386/',
    'https://platform.twitter.com/embed/Tweet.html?id=1593251129147920386',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://platform.twitter.com/embed/Tweet.html?id=1593251129147920386',
    'https://x.com/i/status/1593251129147920386',
  ],
  [
    'https://twitter.com/i/videos/tweet/1593251129147920386',
    'https://x.com/i/status/1593251129147920386',
  ],
  [
    'https://twitter.com/TheEllenShow/status/440322224407314432/photo/1',
    'https://x.com/i/status/440322224407314432',
  ],
]

const anyHostEmbedCases: Array<EmbedCase> = [
  [
    'http://www.example.com/res/community/twitter_embed/?screen_name=EcoWatch&id=778885359811911680',
    'post',
    { scheme: 'http', host: 'www.example.com', id: '778885359811911680' },
  ],
  [
    'https://www.example.com/res/community/twitter_embed/?id=778885359811911680',
    'post',
    { scheme: 'https', host: 'www.example.com', id: '778885359811911680' },
  ],
]

const edgeAnyHostEmbedCases: Array<EmbedCase> = [
  [
    'http://www.example.com/res/community/twitter_embed/?iframe_id=twitter-embed-778885359811911680&amp;screen_name=EcoWatch&amp;id=778885359811911680&amp;name=EcoWatch',
    'post',
    { scheme: 'http', host: 'www.example.com', id: '778885359811911680' },
  ],
]

const refusedAnyHostEmbedValues: Array<string> = [
  'https://www.example.com/res/community/twitter_embed/?screen_name=EcoWatch',
  'https://www.example.com/res/community/twitter_embed/?id=not-a-status',
]

describe('x', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(x, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(x.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(x, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(x.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(x, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(x, [value, expected], true)
    })
  })

  describe('RebelMouse frame', () => {
    const options = { isAnyHost: true }

    it.each(anyHostEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(x, [value, key, params], false, options)
    })

    it.each(edgeAnyHostEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(x, [value, key, params], true, options)
    })

    it.each(refusedAnyHostEmbedValues)('should return undefined for %s', (value) => {
      expect(x.readUrl(value, options)).toBeUndefined()
    })

    it('should write the player of the post the frame names as its main URL', () => {
      const value =
        'http://www.example.com/res/community/twitter_embed/?screen_name=EcoWatch&id=778885359811911680'
      const expected = 'https://platform.twitter.com/embed/Tweet.html?id=778885359811911680'

      expect(x.getMainUrl(value, options)).toBe(expected)
    })

    it('should not read the frame off any host', () => {
      const value =
        'http://www.example.com/res/community/twitter_embed/?screen_name=EcoWatch&id=778885359811911680'

      expect(x.readUrl(value)).toBeUndefined()
      expect(x.getMainUrl(value)).toBeUndefined()
    })
  })
})
