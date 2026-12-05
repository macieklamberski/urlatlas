import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { abcotv } from './abcotv.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://abc7.com/video/embed?pid=5740386',
    'video',
    { scheme: 'https', host: 'abc7.com', pid: '5740386' },
  ],
  [
    'https://6abc.com/video/embed?pid=4708646',
    'video',
    { scheme: 'https', host: '6abc.com', pid: '4708646' },
  ],
  [
    'https://abc7chicago.com/video/embed?pid=1005204',
    'video',
    { scheme: 'https', host: 'abc7chicago.com', pid: '1005204' },
  ],
  [
    'http://abc30.com/video/embed?pid=1731156',
    'video',
    { scheme: 'http', host: 'abc30.com', pid: '1731156' },
  ],
  [
    'https://abc11.com/videoClip/10066461',
    'video',
    { scheme: 'https', host: 'abc11.com', pid: '10066461' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://abc7ny.com/video/embed/?pid=5740386',
    'video',
    { scheme: 'https', host: 'abc7ny.com', pid: '5740386' },
  ],
  [
    'https://abc7.com/VIDEO/EMBED/?pid=5740386',
    'video',
    { scheme: 'https', host: 'abc7.com', pid: '5740386' },
  ],
  [
    'https://www.abc7.com/video/embed/?pid=5740386',
    'video',
    { scheme: 'https', host: 'abc7.com', pid: '5740386' },
  ],
  [
    'https://abc13.com/videoClip/2465723/',
    'video',
    { scheme: 'https', host: 'abc13.com', pid: '2465723' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://abc7.com/video/embed/',
  'https://abc7.com/archive/video/embed/?pid=5740386',
  'https://abc7.com/video/embed/clip/?pid=5740386',
  'https://abcnews.go.com/video/embed?id=39415146',
  'https://evil.test/video/embed/?pid=5740386',
  'https://abc7.com.evil.test/video/embed/?pid=5740386',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://abc7.com/video/embed?pid=5740386', 'https://abc7.com/video/embed?pid=5740386'],
  [
    'https://abc11.com/video/embed?pid=10066461&autoplay=true&utm_source=feed',
    'https://abc11.com/video/embed?pid=10066461',
  ],
  ['http://abc30.com/video/embed?pid=1731156', 'http://abc30.com/video/embed?pid=1731156'],
  ['https://abc11.com/videoClip/10066461', 'https://abc11.com/video/embed?pid=10066461'],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://abc7news.com/video/embed/?pid=5860677', 'https://abc7news.com/video/embed?pid=5860677'],
  ['https://www.abc7.com/video/embed/?pid=5740386', 'https://abc7.com/video/embed?pid=5740386'],
  ['https://6abc.com/videoClip/4708646/', 'https://6abc.com/video/embed?pid=4708646'],
]

describe('abcotv', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(abcotv, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(abcotv.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(abcotv, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(abcotv, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(abcotv, [value, expected], true)
    })
  })
})
