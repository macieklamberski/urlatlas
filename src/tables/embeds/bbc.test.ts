import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { bbc } from './bbc.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://www.bbc.com/news/av-embeds/46292361/vpid/p06sf6tr',
    'news',
    { articleNumber: '46292361', pid: 'p06sf6tr' },
  ],
  [
    'https://www.bbc.com/ws/av-embeds/articles/cy8k2nd7e9no/p0lq8w8f/en-GB',
    'worldService',
    { article: 'cy8k2nd7e9no', pid: 'p0lq8w8f', language: 'en-GB' },
  ],
  ['https://www.bbc.co.uk/programmes/p01tclqw/player', 'programme', { pid: 'p01tclqw' }],
  ['https://www.bbc.com/news/av-embeds/48753590', 'newsArticle', { articleNumber: '48753590' }],
  [
    'https://www.bbc.com/portuguese/av-embeds/brasil-47879036',
    'worldServiceArticle',
    { language: 'portuguese', section: 'brasil', articleNumber: '47879036' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://bbc.com/news/av-embeds/46292361/vpid/p06sf6tr',
    'news',
    { articleNumber: '46292361', pid: 'p06sf6tr' },
  ],
  ['https://www.bbc.co.uk/programmes/p01tclqw/player/', 'programme', { pid: 'p01tclqw' }],
  [
    'http://www.bbc.co.uk/iplayer/playlist/p00l180n/suppress_masterbrand/suppress_related_episodes',
    'programme',
    { scheme: 'http', host: 'www.bbc.co.uk', pid: 'p00l180n' },
  ],
  [
    'https://www.bbc.com/news/av/uk-48753590/naomi-campbell-on-diversity-colourism-and-windrush',
    'newsArticle',
    {
      scheme: 'https',
      host: 'www.bbc.com',
      section: 'uk',
      articleNumber: '48753590',
      slug: 'naomi-campbell-on-diversity-colourism-and-windrush',
    },
  ],
  [
    'https://www.bbc.com/news/av/science-environment-47799042',
    'newsArticle',
    {
      scheme: 'https',
      host: 'www.bbc.com',
      section: 'science-environment',
      articleNumber: '47799042',
    },
  ],
  [
    'https://www.bbc.com/portuguese/brasil-47879036/embed',
    'worldServiceArticle',
    {
      scheme: 'https',
      host: 'www.bbc.com',
      language: 'portuguese',
      section: 'brasil',
      articleNumber: '47879036',
    },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://www.bbc.com/news/av-embeds/cx2g0z9q7lno/vpid/p06sf6tr',
  'https://www.bbc.com/news/av/embed/p06sf6tr/av-embeds',
  'https://www.bbc.com/news/av/embed/p06sf6tr',
  'https://www.bbc.com/news/av-embeds/46292361/vpid/',
  'https://www.bbc.com/ws/av-embeds/articles/cy8k2nd7e9no/en-GB/',
  'https://www.bbc.co.uk/PROGRAMMES/p01tclqw/PLAYER',
  'https://www.bbc.co.uk/syndicationportal/playlist/index/value/15064396',
  'https://evil.test/news/av/embed/p06sf6tr/46292361',
  'https://evil.test/iplayer/playlist/p017rsj2',
  'https://evil.test/iplayer/playlist/p00l180n/suppress_masterbrand',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.bbc.com/news/av-embeds/4629236104/vpid/p06sf6tr',
    'https://www.bbc.com/news/av-embeds/4629236104/vpid/p06sf6tr',
  ],
  ['https://bbc.co.uk/programmes/p08s3bnj', 'https://www.bbc.co.uk/programmes/p08s3bnj/player'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.bbc.com/news/av/embed/p06sf6tr/46292361',
    'https://www.bbc.com/news/av-embeds/46292361/vpid/p06sf6tr',
  ],
  [
    'https://www.bbc.co.uk/news/av/embed/p0707cts/47160831',
    'https://www.bbc.com/news/av-embeds/47160831/vpid/p0707cts',
  ],
  [
    'https://www.bbc.co.uk/ws/av-embeds/articles/cy8k2nd7e9no/p0lq8w8f/en-GB/',
    'https://www.bbc.com/ws/av-embeds/articles/cy8k2nd7e9no/p0lq8w8f/en-GB',
  ],
  [
    'http://www.bbc.co.uk/iplayer/playlist/p017rsj2',
    'https://www.bbc.co.uk/programmes/p017rsj2/player',
  ],
  [
    'http://www.bbc.co.uk/comedy/forge-assets/extra/playlist/p0040t7d.xml',
    'https://www.bbc.co.uk/programmes/p0040t7d/player',
  ],
  [
    'http://www.bbc.co.uk/iplayer/playlist/p00l180n/suppress_masterbrand/suppress_related_episodes',
    'https://www.bbc.co.uk/programmes/p00l180n/player',
  ],
  [
    'https://www.bbc.com/programmes/p01tclqw/player',
    'https://www.bbc.co.uk/programmes/p01tclqw/player',
  ],
  [
    'https://www.bbc.com/news/av/uk-48753590/naomi-campbell-on-diversity-colourism-and-windrush',
    'https://www.bbc.com/news/av-embeds/48753590',
  ],
  [
    'https://www.bbc.com/news/av/business-49155693/would-you-take-time-out-to-watch-someone-eat-on-youtube',
    'https://www.bbc.com/news/av-embeds/49155693',
  ],
  ['https://www.bbc.co.uk/news/av/uk-48753590', 'https://www.bbc.com/news/av-embeds/48753590'],
  [
    'https://www.bbc.com/news/science-environment-35172409/embed',
    'https://www.bbc.com/news/av-embeds/35172409',
  ],
  [
    'https://www.bbc.com/news/av-embeds/science-environment-35172409',
    'https://www.bbc.com/news/av-embeds/35172409',
  ],
  ['https://www.bbc.co.uk/news/av-embeds/46767850', 'https://www.bbc.com/news/av-embeds/46767850'],
  [
    'https://www.bbc.com/portuguese/brasil-47879036/embed',
    'https://www.bbc.com/portuguese/av-embeds/brasil-47879036',
  ],
  [
    'https://www.bbc.com/persian/arts-54563954/embed',
    'https://www.bbc.com/persian/av-embeds/arts-54563954',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.bbc.co.uk/programmes/p01tclqw/player', 'https://www.bbc.co.uk/programmes/p01tclqw'],
  [
    'http://www.bbc.co.uk/iplayer/playlist/p00l180n/suppress_masterbrand/suppress_related_episodes',
    'https://www.bbc.co.uk/programmes/p00l180n',
  ],
  [
    'https://www.bbc.com/news/av/uk-48753590/naomi-campbell-on-diversity-colourism-and-windrush',
    'https://www.bbc.com/news/av/uk-48753590',
  ],
  [
    'https://www.bbc.com/portuguese/av-embeds/brasil-47879036',
    'https://www.bbc.com/portuguese/brasil-47879036',
  ],
  ['https://www.bbc.com/persian/arts-54563954/embed', 'https://www.bbc.com/persian/arts-54563954'],
]

const pagelessEmbedValues: Array<string> = [
  'https://www.bbc.com/news/av-embeds/46292361/vpid/p06sf6tr',
  'https://www.bbc.com/ws/av-embeds/articles/cy8k2nd7e9no/p0lq8w8f/en-GB',
  'https://www.bbc.com/news/av-embeds/48753590',
]

describe('bbc', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(bbc, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(bbc.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(bbc, [value, expected], false)
  })

  it('should build the news embed of a clip in an article', () => {
    const value = {
      articleNumber: '46292361',
      pid: 'p06sf6tr',
    }
    const expected = 'https://www.bbc.com/news/av-embeds/46292361/vpid/p06sf6tr'

    expect(bbc.buildUrl('news', value)).toBe(expected)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(bbc.getPageUrl(value)).toBe(expected)
  })

  it.each(pagelessEmbedValues)('should build no page for %s', (value) => {
    expect(bbc.getPageUrl(value)).toBeUndefined()
  })

  it('should read the section and article number of a news page', () => {
    const value = 'https://www.bbc.com/news/technology-13614478'
    const expected = {
      key: 'news',
      values: { section: 'technology', articleNumber: '13614478' },
    }

    expect(bbc.readPageUrl(value)).toMatchObject(expected)
  })

  it('should read the section and article number of a news page on bbc.co.uk', () => {
    const value = 'http://www.bbc.co.uk/news/technology-13614478'
    const expected = {
      key: 'news',
      values: { section: 'technology', articleNumber: '13614478' },
    }

    expect(bbc.readPageUrl(value)).toMatchObject(expected)
  })

  it('should read the language, section and article number of a World Service page', () => {
    const value = 'https://www.bbc.com/portuguese/brasil-47879036'
    const expected = {
      key: 'worldServiceArticle',
      values: { language: 'portuguese', section: 'brasil', articleNumber: '47879036' },
    }

    expect(bbc.readPageUrl(value)).toMatchObject(expected)
  })

  describe('a section the caller passes', () => {
    it('should build the page of a news player under that section', () => {
      const value = 'https://www.bbc.com/news/av-embeds/13614478/vpid/p00h8wqt'
      const pageOptions = { values: { section: 'technology' } }
      const expected = 'https://www.bbc.com/news/technology-13614478'

      expect(bbc.getPageUrl(value, pageOptions)).toBe(expected)
    })

    it('should build the clip page of a news player by article number under that section', () => {
      const value = 'https://www.bbc.com/news/av-embeds/48753590'
      const pageOptions = { values: { section: 'uk' } }
      const expected = 'https://www.bbc.com/news/av/uk-48753590'

      expect(bbc.getPageUrl(value, pageOptions)).toBe(expected)
    })

    it('should build no page for a news player without one', () => {
      const value = 'https://www.bbc.com/news/av-embeds/13614478/vpid/p00h8wqt'

      expect(bbc.getPageUrl(value)).toBeUndefined()
    })
  })

  it('should build the programmes embed of a clip', () => {
    const value = { pid: 'p017rsj2' }
    const expected = 'https://www.bbc.co.uk/programmes/p017rsj2/player'

    expect(bbc.buildUrl('programme', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(bbc, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(bbc, [value, expected], true)
    })
  })
})
