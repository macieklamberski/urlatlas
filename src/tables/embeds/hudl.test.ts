import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { hudl } from './hudl.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://www.hudl.com/athlete/3949971/highlights/207852394',
    'athlete',
    { athleteId: '3949971', reel: '207852394' },
  ],
  [
    'https://www.hudl.com/embed/video/3/19761882/69609f4ae166c81cc232f5b9',
    'video',
    { kind: '3', owner: '19761882', id: '69609f4ae166c81cc232f5b9' },
  ],
  [
    'https://www.hudl.com/video/3/19761882/69609f4ae166c81cc232f5b9',
    'video',
    { kind: '3', owner: '19761882', id: '69609f4ae166c81cc232f5b9' },
  ],
  [
    'https://www.hudl.com/embed/video/58407c8402b1c80ee42b7112',
    'video',
    { id: '58407c8402b1c80ee42b7112' },
  ],
  [
    'https://www.hudl.com/video/58407c8402b1c80ee42b7112',
    'video',
    { id: '58407c8402b1c80ee42b7112' },
  ],
  [
    'https://www.hudl.com/embed/athlete/3949971/highlights/207852394',
    'athlete',
    { athleteId: '3949971', reel: '207852394' },
  ],
  [
    'https://www.hudl.com/embed/video/3/6929219/5858BDEFFF0D1A25E4A19C68',
    'video',
    { kind: '3', owner: '6929219', id: '5858BDEFFF0D1A25E4A19C68' },
  ],
  [
    'https://www.hudl.com/embed/video/2/406080/60860fcc02b1891750b467cb',
    'video',
    { kind: '2', owner: '406080', id: '60860fcc02b1891750b467cb' },
  ],
  [
    'https://www.hudl.com/embed/team/406080/highlights/60860fcc02b1891750b467cb',
    'video',
    { owner: '406080', id: '60860fcc02b1891750b467cb' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://hudl.com/embed/video/3/19761882/69609f4ae166c81cc232f5b9',
    'video',
    { kind: '3', owner: '19761882', id: '69609f4ae166c81cc232f5b9' },
  ],
  [
    'https://www.hudl.com/EMBED/VIDEO/3/19761882/69609f4ae166c81cc232f5b9',
    'video',
    { kind: '3', owner: '19761882', id: '69609f4ae166c81cc232f5b9' },
  ],
  [
    'https://www.hudl.com/embed/athlete/3949971/highlights/207852394/',
    'athlete',
    { athleteId: '3949971', reel: '207852394' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://www.hudl.com/embed/video/6929219/5858bdefff0d1a25e4a19c68',
  'https://www.hudl.com/x/embed/video/3/6929219/5858bdefff0d1a25e4a19c68',
  'https://www.hudl.com/embed/video/3/6929219/5858bdefff0d1a25e4a19c68/extra',
  'https://www.hudl.com/embed/athlete/3949971/clips/207852394',
  'https://www.hudl.com/embed/athlete/3949971/highlights/207852394/extra',
  'https://www.hudl.com/v/13TVBJ',
  'https://www.hudl.com/technique/video/embed/gsX6IvOM',
  'https://vcloud.hudl.com/broadcast/embed/4047725',
  'http://www.gt.hudl.com/video/3/5398614/5a209cecd45e2a267c46e61b',
  'https://evil.test/embed/athlete/3949971/highlights/207852394',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'http://www.hudl.com/video/3/5290399/57e98e2d842eb2648c8f2338',
    'https://www.hudl.com/embed/video/3/5290399/57e98e2d842eb2648c8f2338',
  ],
  [
    'http://www.hudl.com/video/58407c8402b1c80ee42b7112',
    'https://www.hudl.com/embed/video/58407c8402b1c80ee42b7112',
  ],
  [
    'https://www.hudl.com/embed/video/3/6929219/5858bdefff0d1a25e4a19c68?autoplay=true&utm_source=feed',
    'https://www.hudl.com/embed/video/3/6929219/5858bdefff0d1a25e4a19c68',
  ],
  [
    'https://www.hudl.com/embed/team/406080/highlights/60860fcc02b1891750b467cb',
    'https://www.hudl.com/embed/video/2/406080/60860fcc02b1891750b467cb',
  ],
  [
    'https://www.hudl.com/embed/team/502/highlights/67573817',
    'https://www.hudl.com/embed/video/2/502/67573817',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.hudl.com/EMBED/ATHLETE/3949971/HIGHLIGHTS/207852394',
    'https://www.hudl.com/embed/athlete/3949971/highlights/207852394',
  ],
  [
    'https://www.hudl.com/embed/video/3/6929219/5858bdefff0d1a25e4a19c68/',
    'https://www.hudl.com/embed/video/3/6929219/5858bdefff0d1a25e4a19c68',
  ],
  [
    'https://hudl.com/video/3/19761882/69609f4ae166c81cc232f5b9',
    'https://www.hudl.com/embed/video/3/19761882/69609f4ae166c81cc232f5b9',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.hudl.com/embed/video/3/6929219/5858bdefff0d1a25e4a19c68',
    'https://www.hudl.com/video/3/6929219/5858bdefff0d1a25e4a19c68',
  ],
  [
    'https://www.hudl.com/embed/video/58407c8402b1c80ee42b7112',
    'https://www.hudl.com/video/58407c8402b1c80ee42b7112',
  ],
  [
    'https://www.hudl.com/embed/athlete/3949971/highlights/207852394',
    'https://www.hudl.com/athlete/3949971/highlights/207852394',
  ],
  [
    'https://www.hudl.com/embed/athlete/15370417/highlights/5fdd6cc8b3d2ee108cc3709f',
    'https://www.hudl.com/video/3/15370417/5fdd6cc8b3d2ee108cc3709f',
  ],
  [
    'https://www.hudl.com/embed/team/406080/highlights/60860fcc02b1891750b467cb',
    'https://www.hudl.com/video/2/406080/60860fcc02b1891750b467cb',
  ],
  [
    'https://www.hudl.com/embed/team/502/highlights/67573817',
    'https://www.hudl.com/video/2/502/67573817',
  ],
]

describe('hudl', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(hudl, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(hudl.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(hudl, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(hudl.getPageUrl(value)).toBe(expected)
  })

  it('should build the embed of a video', () => {
    const value = {
      kind: '3',
      owner: '19761882',
      id: '69609f4ae166c81cc232f5b9',
    }
    const expected = 'https://www.hudl.com/embed/video/3/19761882/69609f4ae166c81cc232f5b9'

    expect(hudl.buildUrl('video', value)).toBe(expected)
  })

  it('should build the embed of a bare video id', () => {
    const value = { id: '58407c8402b1c80ee42b7112' }
    const expected = 'https://www.hudl.com/embed/video/58407c8402b1c80ee42b7112'

    expect(hudl.buildUrl('video', value)).toBe(expected)
  })

  it('should build the embed of an athlete reel', () => {
    const value = {
      athleteId: '3949971',
      reel: '207852394',
    }
    const expected = 'https://www.hudl.com/embed/athlete/3949971/highlights/207852394'

    expect(hudl.buildUrl('athlete', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(hudl, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(hudl, [value, expected], true)
    })
  })
})
