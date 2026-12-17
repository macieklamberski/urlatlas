import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { nytimes } from './nytimes.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://www.nytimes.com/video/players/offsite/index.html?videoId=100000004460561',
    'video',
    { id: '100000004460561' },
  ],
  [
    'https://static01.nyt.com/video/players/offsite/index.html?videoId=100000010648638',
    'video',
    { scheme: 'https', host: 'static01.nyt.com', id: '100000010648638' },
  ],
  [
    'https://graphics8.nytimes.com/video/players/offsite/index.html?videoId=100000004077071',
    'video',
    { scheme: 'https', host: 'graphics8.nytimes.com', id: '100000004077071' },
  ],
  [
    'http://graphics8.nytimes.com/bcvideo/1.0/iframe/embed.html?videoId=1247464583973&playerType=embed',
    'video',
    { scheme: 'http', host: 'graphics8.nytimes.com', id: '1247464583973' },
  ],
  [
    'https://www.nytimes.com/svc/oembed/html/?url=https%3A%2F%2Fwww.nytimes.com%2F2020%2F04%2F13%2Fscience%2Fputin-russia-disinformation-health-coronavirus.html',
    'article',
    {
      year: '2020',
      month: '04',
      day: '13',
      section: ['science'],
      slug: 'putin-russia-disinformation-health-coronavirus',
    },
  ],
  [
    'https://www.nytimes.com/svc/oembed/html/?url=https%3A%2F%2Fwww.nytimes.com%2Finteractive%2F2019%2F12%2F19%2Fopinion%2Flocation-tracking-cell-phone.html',
    'article',
    {
      year: '2019',
      month: '12',
      day: '19',
      section: ['opinion'],
      slug: 'location-tracking-cell-phone',
    },
  ],
  [
    'https://www.nytimes.com/svc/oembed/html/?url=https%3A%2F%2Fwww.nytimes.com%2Flive%2F2022%2F01%2F06%2Fworld%2Fomicron-covid-vaccine-tests%2Fcovid-300-million-cases-global',
    'article',
    {
      year: '2022',
      month: '01',
      day: '06',
      section: ['world', 'omicron-covid-vaccine-tests'],
      slug: 'covid-300-million-cases-global',
    },
  ],
  [
    'https://www.nytimes.com/svc/oembed/html/?url=https%3A%2F%2Fbits.blogs.nytimes.com%2F2011%2F06%2F23%2Flatvians-arrested-in-scareware-scam%2F',
    'article',
    {
      blog: 'bits',
      year: '2011',
      month: '06',
      day: '23',
      slug: 'latvians-arrested-in-scareware-scam',
    },
  ],
  [
    'https://www.nytimes.com/svc/oembed/html/?url=https%3A%2F%2Fdealbook.nytimes.com%2F2014%2F11%2F07%2Fsears-weighs-selling-some-stores-to-investment-trust-to-raise-cash%2F',
    'article',
    {
      year: '2014',
      month: '11',
      day: '07',
      slug: 'sears-weighs-selling-some-stores-to-investment-trust-to-raise-cash',
    },
  ],
  [
    'https://www.nytimes.com/svc/oembed/html/?url=https%3A%2F%2Fwww.nytimes.com%2Fathletic%2F6584516%2F2025%2F09%2F02%2Fnfl-first-round-quarterback-busts%2F',
    'article',
    {
      articleId: '6584516',
      year: '2025',
      month: '09',
      day: '02',
      slug: 'nfl-first-round-quarterback-busts',
    },
  ],
  [
    'https://www.nytimes.com/svc/oembed/html/?url=https%3A%2F%2Fwww.nytimes.com%2Farticle%2Fprepare-for-coronavirus.html',
    'article',
    { slug: 'prepare-for-coronavirus' },
  ],
  [
    'https://www.nytimes.com/svc/oembed/html/?url=https%3A%2F%2Fcooking.nytimes.com%2Frecipes%2F1012984-chicken-teriyaki',
    'recipe',
    { recipe: '1012984-chicken-teriyaki' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://www.nytimes.com/video/arts/1247464583973/critics-picks-safe.html',
  'https://www.nytimes.com/video/arts/1247464583973/critics-picks-safe.html?videoId=1247464583973',
  'https://www.nytimes.com/video/players/offsite/index.html',
  'https://evil.test/video/players/offsite/index.html?videoId=100000007370133',
  'https://www.nytimes.com/svc/oembed/html/',
  'https://www.nytimes.com/svc/oembed/html/?url=https%3A%2F%2Fexample.com%2Fpost%2F',
  'https://evil.test/svc/oembed/html/?url=https%3A%2F%2Fwww.nytimes.com%2F2020%2F04%2F13%2Fscience%2Fputin.html',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://static01.nyt.com/video/players/offsite/index.html?videoId=100000010648638',
    'https://www.nytimes.com/video/players/offsite/index.html?videoId=100000010648638',
  ],
  [
    'http://graphics8.nytimes.com/bcvideo/1.0/iframe/embed.html?videoId=1247464583973&playerType=embed',
    'https://www.nytimes.com/video/players/offsite/index.html?videoId=1247464583973',
  ],
  [
    'https://www.nytimes.com/svc/oembed/html/?url=https%3A%2F%2Fwww.nytimes.com%2F2023%2F08%2F19%2Fworld%2Fcanada%2Fkelowna.html#?secret=mDnypfg4do',
    'https://www.nytimes.com/svc/oembed/html/?url=https://www.nytimes.com/2023/08/19/world/canada/kelowna.html',
  ],
  [
    'https://www.nytimes.com/svc/oembed/html/?url=http%3A%2F%2Fwww.nytimes.com%2F2009%2F02%2F12%2Fworld%2Fmiddleeast%2F12dubai.html%3Fsmid%3Dtw-share',
    'https://www.nytimes.com/svc/oembed/html/?url=https://www.nytimes.com/2009/02/12/world/middleeast/12dubai.html',
  ],
  [
    'https://www.nytimes.com/interactive/2019/12/19/opinion/location-tracking-cell-phone.html',
    'https://www.nytimes.com/svc/oembed/html/?url=https://www.nytimes.com/interactive/2019/12/19/opinion/location-tracking-cell-phone.html',
  ],
  [
    'https://www.nytimes.com/svc/oembed/html/?url=https%3A%2F%2Fcooking.nytimes.com%2Frecipes%2F1012984-chicken-teriyaki',
    'https://www.nytimes.com/svc/oembed/html/?url=https://cooking.nytimes.com/recipes/1012984-chicken-teriyaki',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.nytimes.com/svc/oembed/html/?url=https%3A%2F%2Fwww.nytimes.com%2F2023%2F08%2F19%2Fworld%2Fcanada%2Fkelowna.html',
    'https://www.nytimes.com/2023/08/19/world/canada/kelowna.html',
  ],
  [
    'https://www.nytimes.com/svc/oembed/html/?url=https%3A%2F%2Fbits.blogs.nytimes.com%2F2011%2F06%2F23%2Flatvians-arrested-in-scareware-scam%2F',
    'https://bits.blogs.nytimes.com/2011/06/23/latvians-arrested-in-scareware-scam/',
  ],
]

describe('nytimes', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(nytimes, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(nytimes.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(nytimes, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(nytimes.getPageUrl(value)).toBe(expected)
  })

  it.todo('should read the video page as the embed', () => {
    // `/video/{section}/{id}/{slug}.html` names the video. Without a check on the id, the page
    // template reads the player path with no `videoId` as the video `offsite`.
  })
})
