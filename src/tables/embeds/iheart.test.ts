import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { iheart } from './iheart.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://www.iheart.com/podcast/24837940/episode/305951801/?embed=true',
    'episode',
    { showId: '24837940', episodeId: '305951801' },
  ],
  [
    'https://beta.iheart.com/podcast/24837940/episode/305951801/',
    'episode',
    { scheme: 'https', host: 'beta.iheart.com', showId: '24837940', episodeId: '305951801' },
  ],
  [
    'https://www.iheart.com/podcast/1119-people-every-day-76003809/episode/linda-evangelistas-cosmetic-procedure-nightmare-92987656/',
    'episode',
    {
      scheme: 'https',
      host: 'www.iheart.com',
      showSlug: '1119-people-every-day',
      showId: '76003809',
      episodeSlug: 'linda-evangelistas-cosmetic-procedure-nightmare',
      episodeId: '92987656',
    },
  ],
  ['https://www.iheart.com/podcast/24837940/?embed=true', 'podcast', { id: '24837940' }],
  [
    'https://www.iheart.com/podcast/211-heather-du-plessis-allan-24837940/',
    'podcast',
    {
      scheme: 'https',
      host: 'www.iheart.com',
      slug: '211-heather-du-plessis-allan',
      id: '24837940',
    },
  ],
  ['https://www.iheart.com/live/177/?embed=true', 'live', { id: '177' }],
  [
    'https://www.iheart.com/live/kfi-am-640-177/',
    'live',
    { scheme: 'https', host: 'www.iheart.com', slug: 'kfi-am-640', id: '177' },
  ],
  ['https://www.iheart.com/artist/337578/?embed=true', 'artist', { id: '337578' }],
  [
    'https://www.iheart.com/artist/bruno-mars-337578/',
    'artist',
    { scheme: 'https', host: 'www.iheart.com', slug: 'bruno-mars', id: '337578' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://iheart.com/podcast/24837940/episode/305951801/',
    'episode',
    { scheme: 'https', host: 'iheart.com', showId: '24837940', episodeId: '305951801' },
  ],
  [
    'https://www.iheart.com/PODCAST/84297824/EPISODE/87767164/',
    'episode',
    { scheme: 'https', host: 'www.iheart.com', showId: '84297824', episodeId: '87767164' },
  ],
  [
    'https://www.iheart.com/live/pride-radio-3949',
    'live',
    { scheme: 'https', host: 'www.iheart.com', slug: 'pride-radio', id: '3949' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://www.iheart.com/podcast/the-woj-pod/',
  'https://www.iheart.com/podcast/category/news-and-politics-106/extra/',
  'https://www.iheart.com/podcast/84297824/episode/87767164/extra',
  'https://www.iheart.com/x/podcast/84297824/?embed=true',
  'https://www.iheart.com/zzroute/kfi-am-640-177/?embed=true',
  'https://www.iheart.com/widget/?showId=25229902&episodeId=27347420',
  'https://evil.test/podcast/84297824/episode/87767164/?embed=true',
  'https://iheart.com.evil.test/live/177/',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.iheart.com/podcast/24837940/episode/337745026/?embed=true&pname=newstalkzb_web&sc=podcast_episode_embed',
    'https://www.iheart.com/podcast/24837940/episode/337745026/?embed=true',
  ],
  [
    'https://beta.iheart.com/podcast/24837940/episode/305951801/?embed=true',
    'https://www.iheart.com/podcast/24837940/episode/305951801/?embed=true',
  ],
  [
    'https://www.iheart.com/podcast/274-the-woj-27977436/episode/bobby-marks-on-trade-deadline-in-56902288/?embed=true',
    'https://www.iheart.com/podcast/27977436/episode/56902288/?embed=true',
  ],
  [
    'https://www.iheart.com/podcast/211-heather-du-plessis-allan-24837940/?embed=true',
    'https://www.iheart.com/podcast/24837940/?embed=true',
  ],
  ['https://www.iheart.com/artist/337578/', 'https://www.iheart.com/artist/337578/?embed=true'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.iheart.com/live/pride-radio-3949?embed=true',
    'https://www.iheart.com/live/3949/?embed=true',
  ],
  [
    'https://www.iheart.com/artist/bruno-mars-337578?app=listen&embed=true',
    'https://www.iheart.com/artist/337578/?embed=true',
  ],
  [
    'https://www.iheart.com/PODCAST/84297824/EPISODE/87767164/?embed=true',
    'https://www.iheart.com/podcast/84297824/episode/87767164/?embed=true',
  ],
  ['https://www.iheart.com/LIVE/177/?embed=true', 'https://www.iheart.com/live/177/?embed=true'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.iheart.com/podcast/24837940/episode/305951801/?embed=true',
    'https://www.iheart.com/podcast/24837940/episode/305951801/',
  ],
  [
    'https://www.iheart.com/podcast/24837940/?embed=true',
    'https://www.iheart.com/podcast/24837940/',
  ],
  ['https://www.iheart.com/live/177/?embed=true', 'https://www.iheart.com/live/177/'],
  ['https://www.iheart.com/artist/337578/?embed=true', 'https://www.iheart.com/artist/337578/'],
]

describe('iheart', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(iheart, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(iheart.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(iheart, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(iheart.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(iheart, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(iheart, [value, expected], true)
    })
  })
})
