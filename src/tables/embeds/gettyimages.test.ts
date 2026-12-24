import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { gettyimages } from './gettyimages.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://embed.gettyimages.com/embed/492381322?et=cDxg5NFcRMx1XLFxZDgc0w&tld=com&viewMoreLink=on&sig=VHEk4Nmc0V832P7TTYFTGYLHOid_pXnO05LCJzLgVIY=&caption=true',
    'image',
    {
      id: '492381322',
      query: {
        et: 'cDxg5NFcRMx1XLFxZDgc0w',
        tld: 'com',
        viewMoreLink: 'on',
        sig: 'VHEk4Nmc0V832P7TTYFTGYLHOid_pXnO05LCJzLgVIY=',
        caption: 'true',
      },
    },
  ],
  [
    'https://embed.gettyimages.com/embed/123456789?et=abc&sig=def=',
    'image',
    { id: '123456789', query: { et: 'abc', sig: 'def=' } },
  ],
  ['https://www.gettyimages.com/detail/491183014', 'image', { id: '491183014' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://embed.gettyimages.com/EMBED/674950774?et=abc&sig=def=',
    'image',
    { id: '674950774', query: { et: 'abc', sig: 'def=' } },
  ],
  [
    'https://embed.gettyimages.com/embed/674950774/?et=abc&sig=def=',
    'image',
    { id: '674950774', query: { et: 'abc', sig: 'def=' } },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://embed.gettyimages.com/x/embed/491183014?sig=x',
  'https://embed.gettyimages.com/embed/491183014/extra?sig=x',
  'https://embed-cdn.gettyimages.com/widgets.js',
  'https://evil.test/embed/491183014?sig=x',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://embed.gettyimages.com/embed/674950774?et=4AHdkSWcRDxQ4l2sDHBIOA&tld=com&viewMoreLink=on&sig=5sVUWW_CnKTtYzfjDnnapRVqjnSK-3499ZUkhrnRc1g=&caption=true',
    'https://embed.gettyimages.com/embed/674950774?et=4AHdkSWcRDxQ4l2sDHBIOA&tld=com&viewMoreLink=on&sig=5sVUWW_CnKTtYzfjDnnapRVqjnSK-3499ZUkhrnRc1g=&caption=true',
  ],
  [
    'http://embed.gettyimages.com/embed/1179214625?et=c6v3oJKLRHl-sP1_Ytjj1g&tld=co.uk&sig=C3Ss6cEqvxD2EKAfIWt5vBh0z1hAqmd0p0OJ-7fcJJQ=&caption=false&ver=1#top',
    'https://embed.gettyimages.com/embed/1179214625?et=c6v3oJKLRHl-sP1_Ytjj1g&tld=co.uk&sig=C3Ss6cEqvxD2EKAfIWt5vBh0z1hAqmd0p0OJ-7fcJJQ=&caption=false&ver=1',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://embed.gettyimages.com/EMBED/674950774?et=abc&sig=def=',
    'https://embed.gettyimages.com/embed/674950774?et=abc&sig=def=',
  ],
  [
    'https://embed.gettyimages.com/embed/674950774/?et=abc&sig=def=',
    'https://embed.gettyimages.com/embed/674950774?et=abc&sig=def=',
  ],
  [
    'https://embed.gettyimages.com/embed/674950774?et=4AHdkSWcRDxQ4l2sDHBIOA&amp;tld=com&amp;viewMoreLink=on&amp;sig=5sVUWW_CnKTtYzfjDnnapRVqjnSK-3499ZUkhrnRc1g=&amp;caption=true',
    'https://embed.gettyimages.com/embed/674950774?et=4AHdkSWcRDxQ4l2sDHBIOA&tld=com&viewMoreLink=on&sig=5sVUWW_CnKTtYzfjDnnapRVqjnSK-3499ZUkhrnRc1g=&caption=true',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://embed.gettyimages.com/embed/83621?et=cDxg5NFcRMx1XLFxZDgc0w&tld=com&sig=VHEk4Nmc0V832P7TTYFTGYLHOid_pXnO05LCJzLgVIY=',
    'https://www.gettyimages.com/detail/83621',
  ],
]

describe('gettyimages', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(gettyimages, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(gettyimages.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(gettyimages, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(gettyimages.getPageUrl(value)).toBe(expected)
  })

  it.todo('should return undefined for an embed with no signature', () => {
    // `/embed/{id}` with no `sig`, as a `gty.im/{id}` share link would build, answers 400. The
    // table reads it as the image, since a row cannot demand a query it does not name.
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(gettyimages, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(gettyimages, [value, expected], true)
    })
  })
})
