import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { audioboom } from './audioboom.js'

const embedCases: Array<EmbedCase> = [
  ['https://embeds.audioboom.com/posts/8388499/embed/v4', 'post', { postId: '8388499' }],
  [
    'https://embeds.audioboom.com/posts/6479208-eddie-jones-england-s-forward-power/embed/v4',
    'post',
    {
      host: 'embeds.audioboom.com',
      postId: '6479208',
      slug: 'eddie-jones-england-s-forward-power',
      version: 'v4',
      scheme: 'https',
    },
  ],
  [
    'https://embeds.audioboom.com/posts/8292430/embed',
    'post',
    { host: 'embeds.audioboom.com', postId: '8292430', scheme: 'https' },
  ],
  [
    'https://audioboom.com/posts/8388499-satyadaka-and-sarvananda-sharing-a-dharma-life/embed',
    'post',
    {
      host: 'audioboom.com',
      postId: '8388499',
      slug: 'satyadaka-and-sarvananda-sharing-a-dharma-life',
      scheme: 'https',
    },
  ],
  [
    'https://audioboom.com/posts/8388499',
    'post',
    { host: 'audioboom.com', postId: '8388499', scheme: 'https' },
  ],
  [
    'https://audioboom.com/posts/8388499-satyadaka-and-sarvananda-sharing-a-dharma-life',
    'post',
    {
      host: 'audioboom.com',
      postId: '8388499',
      slug: 'satyadaka-and-sarvananda-sharing-a-dharma-life',
      scheme: 'https',
    },
  ],
  [
    'https://audioboo.fm/boos/2158735-rty-at-ictedu-conference/embed/v2?eid=AQAAAKtDe1OP8CAA',
    'post',
    {
      host: 'audioboo.fm',
      postId: '2158735',
      slug: 'rty-at-ictedu-conference',
      version: 'v2',
      scheme: 'https',
    },
  ],
  [
    'http://audioboo.fm/boos/1078557-la-minute-gourmande-du-27-novembre-la-faim-on-peut-la-convoquer/embed',
    'post',
    {
      host: 'audioboo.fm',
      postId: '1078557',
      slug: 'la-minute-gourmande-du-27-novembre-la-faim-on-peut-la-convoquer',
      scheme: 'http',
    },
  ],
  [
    'https://audioboo.fm/boos/123456/embed',
    'post',
    { host: 'audioboo.fm', postId: '123456', scheme: 'https' },
  ],
  [
    'https://audioboom.com/boos/2682680',
    'post',
    { host: 'audioboom.com', postId: '2682680', scheme: 'https' },
  ],
  [
    'https://audioboo.fm/boos/2158735-rty-at-ictedu-conference',
    'post',
    { host: 'audioboo.fm', postId: '2158735', slug: 'rty-at-ictedu-conference', scheme: 'https' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://embeds.audioboom.com/posts/8388499/embed/v4/', 'post', { postId: '8388499' }],
]

const refusedEmbedValues: Array<string> = [
  'https://embeds.audioboom.com/posts/joyous-jingles/embed',
  'http://audioboo.fm/boos/10535-test-for-hawai-i-arts-workshop.mp3',
  'https://audioboom.com/channels/news',
  'https://audioboom.com/about',
  'https://boos.audioboo.fm/swf/fullsize_player.swf',
  'https://embeds.audioboom.com/posts/8388499/embed/latest',
  'https://example.com/posts/8388499/embed/v4',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://embeds.audioboom.com/posts/6479208-eddie-jones-england-s-forward-power/embed/v4',
    'https://embeds.audioboom.com/posts/6479208/embed/v4',
  ],
  [
    'https://embeds.audioboom.com/posts/8292430/embed',
    'https://embeds.audioboom.com/posts/8292430/embed/v4',
  ],
  [
    'https://audioboom.com/posts/8388499-satyadaka-and-sarvananda-sharing-a-dharma-life',
    'https://embeds.audioboom.com/posts/8388499/embed/v4',
  ],
  [
    'https://audioboo.fm/boos/2158735-rty-at-ictedu-conference/embed/v2?eid=AQAAAKtDe1OP8CAA',
    'https://embeds.audioboom.com/posts/2158735/embed/v4',
  ],
  [
    'http://audioboo.fm/boos/1078557-la-minute-gourmande-du-27-novembre-la-faim-on-peut-la-convoquer/embed',
    'https://embeds.audioboom.com/posts/1078557/embed/v4',
  ],
  [
    'https://embeds.audioboom.com/posts/8325592/embed/hero',
    'https://embeds.audioboom.com/posts/8325592/embed/v4',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://embeds.audioboom.com/posts/8388499/embed/v4/',
    'https://embeds.audioboom.com/posts/8388499/embed/v4',
  ],
]

describe('audioboom', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(audioboom, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(audioboom.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(audioboom, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(audioboom, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(audioboom, [value, expected], true)
    })
  })
})
