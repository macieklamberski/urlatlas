import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { fc2 } from './fc2.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://video.fc2.com/embed/player/20200926MmXGa7y7/',
    'video',
    { videoId: '20200926MmXGa7y7' },
  ],
  ['http://video.fc2.com/embed/player/20101012GXMya76M/', 'video', { videoId: '20101012GXMya76M' }],
  [
    'http://video.fc2.com/flv2.swf?i=20110429BeKRJW90&d=91&movie_stop=off&rel=1',
    'video',
    { videoId: '20110429BeKRJW90', d: '91', scheme: 'http' },
  ],
  [
    'http://video.fc2.com/flv2.swf?i=20140101rnmrPW9W&d=5774&tl=%E5%A4%A7%E6%99%A6%E6%97%A5SP',
    'video',
    { videoId: '20140101rnmrPW9W', d: '5774', tl: '大晦日SP', scheme: 'http' },
  ],
  [
    'https://admin.blog.fc2.com/fc2video2.php?id=20230116F3WJd7kn&uno=12879754',
    'video',
    { videoId: '20230116F3WJd7kn', scheme: 'https' },
  ],
  [
    'http://admin.blog.fc2.com/fc2video2.php?id=20150612T5yKXfrt&rel=1&uno=2136975',
    'video',
    { videoId: '20150612T5yKXfrt', scheme: 'http' },
  ],
  [
    'http://video.fc2.com/ja/content/20130822huqehDnu/',
    'video',
    { language: 'ja', videoId: '20130822huqehDnu', scheme: 'http' },
  ],
  [
    'https://video.fc2.com/content/20190922FrnqLhsk/',
    'video',
    { videoId: '20190922FrnqLhsk', scheme: 'https' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://video.fc2.com/embed/player/20200926MmXGa7y7', 'video', { videoId: '20200926MmXGa7y7' }],
  [
    'https://video.fc2.com/Embed/Player/20200926MmXGa7y7/',
    'video',
    { videoId: '20200926MmXGa7y7' },
  ],
  [
    'https://video.fc2.com//embed/player/20201116TN305VJr/',
    'video',
    { videoId: '20201116TN305VJr' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://video.fc2.com/embed/player/20200926MmXGa7y7/extra',
  'https://video.fc2.com/x/embed/player/20200926MmXGa7y7/',
  'https://video.fc2.com/embed/widget/20200926MmXGa7y7/',
  'https://example.com/embed/player/20200926MmXGa7y7/',
  'http://video.fc2.com/flv2.swf?d=91&rel=1',
  'http://video.fc2.com/x/flv2.swf?i=20110429BeKRJW90',
  'https://admin.blog.fc2.com/fc2video2.php?uno=12879754',
  'https://evil.test/fc2video2.php?admin.blog.fc2.com/fc2video2.php&id=20230116F3WJd7kn',
  'https://blog.fc2.com/fc2video2.php?id=20230116F3WJd7kn',
  'https://video.fc2.com/a/content/20190922FrnqLhsk/',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://video.fc2.com/embed/player/20210528p7G2xWt4/?tg=TWpFek1ETTBOVEE9&sg=0&utm_source=feed',
    'https://video.fc2.com/embed/player/20210528p7G2xWt4/',
  ],
  [
    'http://video.fc2.com/embed/player/20101012GXMya76M/',
    'https://video.fc2.com/embed/player/20101012GXMya76M/',
  ],
  [
    'http://video.fc2.com/flv2.swf?t=201407280507&i=20100506H02nTqDg&d=20&rel=1',
    'https://video.fc2.com/embed/player/20100506H02nTqDg/',
  ],
  [
    'https://admin.blog.fc2.com/fc2video2.php?id=20101012GXMya76M&s=1&rel=1&uno=7288880',
    'https://video.fc2.com/embed/player/20101012GXMya76M/',
  ],
  [
    'http://video.fc2.com/ja/content/20130822huqehDnu/',
    'https://video.fc2.com/embed/player/20130822huqehDnu/',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://video.fc2.com/Embed/Player/20200926MmXGa7y7/',
    'https://video.fc2.com/embed/player/20200926MmXGa7y7/',
  ],
  [
    'https://video.fc2.com//embed/player/20201116TN305VJr/',
    'https://video.fc2.com/embed/player/20201116TN305VJr/',
  ],
  [
    'https://video.fc2.com/embed/player/20200926MmXGa7y7',
    'https://video.fc2.com/embed/player/20200926MmXGa7y7/',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://video.fc2.com/embed/player/20210528p7G2xWt4/',
    'https://video.fc2.com/content/20210528p7G2xWt4/',
  ],
  [
    'http://video.fc2.com/flv2.swf?i=20101012GXMya76M',
    'https://video.fc2.com/content/20101012GXMya76M/',
  ],
]

describe('fc2', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(fc2, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(fc2.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(fc2, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(fc2.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(fc2, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(fc2, [value, expected], true)
    })
  })
})
