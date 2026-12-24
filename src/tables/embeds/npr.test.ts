import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { npr } from './npr.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://www.npr.org/player/embed/550179668/551339989',
    'story',
    { storyId: '550179668', mediaId: '551339989' },
  ],
  [
    'https://www.npr.org/player/embed/nx-s1-5349649/nx-s1-5412080-1',
    'story',
    { storyId: 'nx-s1-5349649', mediaId: 'nx-s1-5412080-1' },
  ],
  [
    'https://www.npr.org/embedded-video?storyId=g-s1-74060&mediaId=g-s1-74060-100',
    'video',
    { storyId: 'g-s1-74060', mediaId: 'g-s1-74060-100' },
  ],
  [
    'http://www.npr.org/templates/event/embeddedVideo.php?storyId=191047262&mediaId=191050756',
    'video',
    { storyId: '191047262', mediaId: '191050756' },
  ],
  [
    'https://www.npr.org/player/embeddable/video/player.html?i=141331825&m=141398010',
    'video',
    { storyId: '141331825', mediaId: '141398010' },
  ],
  [
    'http://www.npr.org/v2/?i=131050832&m=131389645&t=video',
    'video',
    { storyId: '131050832', mediaId: '131389645' },
  ],
  [
    'http://www.npr.org/v2/?i=340005056&m=340005057&t=audio',
    'story',
    { storyId: '340005056', mediaId: '340005057' },
  ],
  [
    'http://www.npr.org/v2?i=340005056&m=340005057&t=audio',
    'story',
    { storyId: '340005056', mediaId: '340005057' },
  ],
  [
    'http://www.npr.org/v2/?i=340005056&m=340005057',
    'story',
    { storyId: '340005056', mediaId: '340005057' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'http://www.npr.org/v2/?i=365994454&m=365995120;t=audio',
    'story',
    { storyId: '365994454', mediaId: '365995120' },
  ],
  [
    'http://www.npr.org/v2/?i=131050832&m=131389645;t=video',
    'video',
    { storyId: '131050832', mediaId: '131389645' },
  ],
  [
    'https://npr.org/player/embed/550179668/551339989',
    'story',
    { storyId: '550179668', mediaId: '551339989' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://www.npr.org/sections/thetwo-way/2017/01/01/500000000/a-story',
  'https://www.npr.org/player/embed/550179668',
  'https://www.npr.org/player/embed/1/2/3',
  'https://www.npr.org/player/foo/340005056/340005057',
  'https://www.npr.org/embedded-video?storyId=141331825',
  'https://www.npr.org/embedded-video?mediaId=141398010',
  'https://www.npr.org/embedded-video/extra?storyId=141331825&mediaId=141398010',
  'http://www.npr.org/v2/?i=340005056&t=audio',
  'http://www.npr.org/v3/?i=340005056&m=340005057&t=audio',
  'https://ondemand.npr.org/player/embed/550179668/551339989',
  'https://evil.test/player/embed/550179668/551339989',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.npr.org/embedded-video?storyId=g-s1-74060&mediaId=g-s1-74060-100&jwMediaType=music',
    'https://www.npr.org/embedded-video?storyId=g-s1-74060&mediaId=g-s1-74060-100',
  ],
  [
    'http://www.npr.org/templates/event/embeddedVideo.php?storyId=191047262&mediaId=191050756',
    'https://www.npr.org/embedded-video?storyId=191047262&mediaId=191050756',
  ],
  [
    'https://www.npr.org/player/embeddable/video/player.html?i=141331825&m=141398010',
    'https://www.npr.org/embedded-video?storyId=141331825&mediaId=141398010',
  ],
  [
    'http://www.npr.org/v2/?i=131050832&m=131389645&t=video',
    'https://www.npr.org/embedded-video?storyId=131050832&mediaId=131389645',
  ],
  [
    'http://www.npr.org/v2/?i=340005056&m=340005057&t=audio',
    'https://www.npr.org/player/embed/340005056/340005057',
  ],
  [
    'http://www.npr.org/v2/?i=340005056&m=340005057/../../stolen&t=audio',
    'https://www.npr.org/player/embed/340005056/340005057%2F..%2F..%2Fstolen',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'http://www.npr.org/v2/?i=365994454&m=365995120;t=audio',
    'https://www.npr.org/player/embed/365994454/365995120',
  ],
  [
    'https://npr.org/embedded-video?storyId=g-s1-74060&mediaId=g-s1-74060-100',
    'https://www.npr.org/embedded-video?storyId=g-s1-74060&mediaId=g-s1-74060-100',
  ],
]

describe('npr', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(npr, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(npr.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(npr, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(npr, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(npr, [value, expected], true)
    })
  })
})
