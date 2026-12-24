import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { audiomack } from './audiomack.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://audiomack.com/embed3/hhs1987/pound-cake-freestyle-2',
    'song',
    { artist: 'hhs1987', slug: 'pound-cake-freestyle-2' },
  ],
  [
    'https://audiomack.com/embed4-album/creative-soul-music-group-1/satisfaction-ep',
    'album',
    { artist: 'creative-soul-music-group-1', slug: 'satisfaction-ep' },
  ],
  [
    'https://audiomack.com/embed/larrynorman/song/burn-2',
    'song',
    { artist: 'larrynorman', slug: 'burn-2' },
  ],
  [
    'https://audiomack.com/embed/mlgmusiz/song/new-year-new-glory?key=a1b2c3',
    'song',
    { artist: 'mlgmusiz', slug: 'new-year-new-glory', key: 'a1b2c3' },
  ],
  [
    'https://audiomack.com/embed/song/larrynorman/burn-2?background=1',
    'song',
    { artist: 'larrynorman', slug: 'burn-2' },
  ],
  [
    'https://audiomack.com/larrynorman/song/burn-2',
    'song',
    { artist: 'larrynorman', slug: 'burn-2' },
  ],
  [
    'https://audiomack.com/embed/chuuwee/album/cool-world',
    'album',
    { artist: 'chuuwee', slug: 'cool-world' },
  ],
  [
    'https://audiomack.com/chuuwee/album/cool-world',
    'album',
    { artist: 'chuuwee', slug: 'cool-world' },
  ],
  [
    'https://audiomack.com/embed/audiomack/playlist/90s-dance-hits',
    'playlist',
    { artist: 'audiomack', slug: '90s-dance-hits' },
  ],
  [
    'https://audiomack.com/embed/playlist/audiomack/90s-dance-hits',
    'playlist',
    { artist: 'audiomack', slug: '90s-dance-hits' },
  ],
  [
    'https://audiomack.com/audiomack/playlist/90s-dance-hits',
    'playlist',
    { artist: 'audiomack', slug: '90s-dance-hits' },
  ],
  [
    'https://audiomack.com/embed/larry%2Fnorman/song/burn-2',
    'song',
    { artist: 'larry/norman', slug: 'burn-2' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'http://www.audiomack.com/embed3/hhs1987/pound-cake-freestyle-2?c1=fc881e',
    'song',
    { artist: 'hhs1987', slug: 'pound-cake-freestyle-2' },
  ],
  [
    'http://www.audiomack.com/embed2/knightstalker/defcon-2?btn=ff8a00&bg=34342e',
    'song',
    { artist: 'knightstalker', slug: 'defcon-2' },
  ],
  [
    'http://www.audiomack.com/embed4/jhoss/til-the-morn?c1=fc881e&bg=f2f2f2',
    'song',
    { artist: 'jhoss', slug: 'til-the-morn' },
  ],
  [
    'http://www.audiomack.com/embed4-large/costill8nine/happy-dirty',
    'song',
    { artist: 'costill8nine', slug: 'happy-dirty' },
  ],
  [
    'http://www.audiomack.com/embed3-album/chuuwee/cool-world?c1=00ffff&bg=f2f2f2',
    'album',
    { artist: 'chuuwee', slug: 'cool-world' },
  ],
  [
    'http://www.audiomack.com/embed4-album/creative-soul-music-group-1/satisfaction-ep',
    'album',
    { artist: 'creative-soul-music-group-1', slug: 'satisfaction-ep' },
  ],
  [
    'https://www.audiomack.com/embed/larrynorman/song/burn-2',
    'song',
    { artist: 'larrynorman', slug: 'burn-2' },
  ],
  [
    'https://audiomack.com/embed/larrynorman/Song/burn-2',
    'song',
    { artist: 'larrynorman', slug: 'burn-2' },
  ],
  [
    'https://audiomack.com/embed/larrynorman/song/burn-2/',
    'song',
    { artist: 'larrynorman', slug: 'burn-2' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://audiomack.com/embed/larrynorman/song',
  'https://audiomack.com/embed/larrynorman/video/burn-2',
  'https://audiomack.com/embed/larrynorman/mixtape/burn-2',
  'https://audiomack.com/embed/larrynorman/toString/burn-2',
  'https://audiomack.com/embed3/hhs1987',
  'https://audiomack.com/widget/larrynorman/song/burn-2',
  'https://audiomack.com/search?q=burn',
  'https://evil.test/embed/larrynorman/song/burn-2',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://audiomack.com/embed/mlgmusiz/song/new-year-new-glory?background=1&autoplay=1&utm_source=fb&fbclid=abc',
    'https://audiomack.com/embed/mlgmusiz/song/new-year-new-glory',
  ],
  [
    'https://audiomack.com/embed/song/mlgmusiz/new-year-new-glory?key=a1b2c3',
    'https://audiomack.com/embed/mlgmusiz/song/new-year-new-glory?key=a1b2c3',
  ],
  [
    'https://audiomack.com/embed/playlist/audiomack/90s-dance-hits',
    'https://audiomack.com/embed/audiomack/playlist/90s-dance-hits',
  ],
  [
    'https://audiomack.com/larrynorman/song/burn-2',
    'https://audiomack.com/embed/larrynorman/song/burn-2',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'http://www.audiomack.com/embed3/hhs1987/pound-cake-freestyle-2?c1=fc881e',
    'https://audiomack.com/embed/hhs1987/song/pound-cake-freestyle-2',
  ],
  [
    'http://www.audiomack.com/embed4-album/creative-soul-music-group-1/satisfaction-ep',
    'https://audiomack.com/embed/creative-soul-music-group-1/album/satisfaction-ep',
  ],
  [
    'https://www.audiomack.com/embed/larrynorman/song/burn-2',
    'https://audiomack.com/embed/larrynorman/song/burn-2',
  ],
  [
    'https://audiomack.com/embed/larrynorman/Song/burn-2',
    'https://audiomack.com/embed/larrynorman/song/burn-2',
  ],
  [
    'https://audiomack.com/embed/larrynorman/song/burn-2/',
    'https://audiomack.com/embed/larrynorman/song/burn-2',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://audiomack.com/embed/larrynorman/song/burn-2',
    'https://audiomack.com/larrynorman/song/burn-2',
  ],
  [
    'https://audiomack.com/embed/chuuwee/album/cool-world',
    'https://audiomack.com/chuuwee/album/cool-world',
  ],
  [
    'https://audiomack.com/embed/playlist/audiomack/90s-dance-hits',
    'https://audiomack.com/audiomack/playlist/90s-dance-hits',
  ],
  [
    'http://www.audiomack.com/embed3/hhs1987/pound-cake-freestyle-2?c1=fc881e',
    'https://audiomack.com/hhs1987/song/pound-cake-freestyle-2',
  ],
]

describe('audiomack', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(audiomack, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(audiomack.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(audiomack, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(audiomack.getPageUrl(value)).toBe(expected)
  })

  it('should build no page for a private item', () => {
    const value = 'https://audiomack.com/embed/mlgmusiz/song/new-year-new-glory?key=a1b2c3'

    expect(audiomack.getPageUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(audiomack, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(audiomack, [value, expected], true)
    })
  })
})
