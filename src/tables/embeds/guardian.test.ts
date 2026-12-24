import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { guardian } from './guardian.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://embed.theguardian.com/embed/video/society/video/2015/jun/18/superbugs-la-mrsa-pigs-antibiotics-video',
    'video',
    {
      section: 'society',
      year: '2015',
      month: 'jun',
      day: '18',
      slug: 'superbugs-la-mrsa-pigs-antibiotics-video',
    },
  ],
  [
    'http://embed.theguardian.com/embed/video/us-news/video/2015/apr/30/freddie-gray-neighbors-baltimore-video',
    'video',
    {
      section: 'us-news',
      year: '2015',
      month: 'apr',
      day: '30',
      slug: 'freddie-gray-neighbors-baltimore-video',
    },
  ],
  [
    'https://theguardian.com/society/video/2015/jun/18/superbugs-la-mrsa-pigs-antibiotics-video',
    'video',
    {
      scheme: 'https',
      host: 'theguardian.com',
      section: 'society',
      year: '2015',
      month: 'jun',
      day: '18',
      slug: 'superbugs-la-mrsa-pigs-antibiotics-video',
    },
  ],
  [
    'http://guardian.co.uk/uk/video/2011/aug/09/london-riots-london',
    'video',
    {
      scheme: 'http',
      host: 'guardian.co.uk',
      section: 'uk',
      year: '2011',
      month: 'aug',
      day: '09',
      slug: 'london-riots-london',
    },
  ],
  [
    'http://guardian.co.uk/uk/video/2011/aug/09/london-riots-london/json',
    'video',
    {
      scheme: 'http',
      host: 'guardian.co.uk',
      section: 'uk',
      year: '2011',
      month: 'aug',
      day: '09',
      slug: 'london-riots-london',
    },
  ],
  [
    'http://embedded-video.guardianapps.co.uk/?a=false&u=/politics/video/2014/feb/04/ukip-mep-gerard-batten-explosion-mosques-video',
    'video',
    {
      scheme: 'https',
      host: 'theguardian.com',
      section: 'politics',
      year: '2014',
      month: 'feb',
      day: '04',
      slug: 'ukip-mep-gerard-batten-explosion-mosques-video',
    },
  ],
  [
    'http://embedded-video.guardianapps.co.uk/?a=false&u=/world/video/2013/mar/17/monster-eggs-miracle-chicken-china-video',
    'video',
    {
      scheme: 'https',
      host: 'theguardian.com',
      section: 'world',
      year: '2013',
      month: 'mar',
      day: '17',
      slug: 'monster-eggs-miracle-chicken-china-video',
    },
  ],
  [
    'http://embedded-video.guardianapps.co.uk/?a=false&u=/world/video/2013/sep/03/malala-yousafzai-opens-library-birmingham-video',
    'video',
    {
      scheme: 'https',
      host: 'theguardian.com',
      section: 'world',
      year: '2013',
      month: 'sep',
      day: '03',
      slug: 'malala-yousafzai-opens-library-birmingham-video',
    },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://www.theguardian.com/world/video/2015/sep/21/viola-davis-speech-2015-emmys-video',
    'video',
    {
      scheme: 'https',
      host: 'theguardian.com',
      section: 'world',
      year: '2015',
      month: 'sep',
      day: '21',
      slug: 'viola-davis-speech-2015-emmys-video',
    },
  ],
  [
    'http://www.guardian.co.uk/uk/video/2011/aug/09/london-riots-london',
    'video',
    {
      scheme: 'http',
      host: 'guardian.co.uk',
      section: 'uk',
      year: '2011',
      month: 'aug',
      day: '09',
      slug: 'london-riots-london',
    },
  ],
  [
    'http://www.guardian.co.uk/uk/video/2011/aug/09/london-riots-london/json',
    'video',
    {
      scheme: 'http',
      host: 'guardian.co.uk',
      section: 'uk',
      year: '2011',
      month: 'aug',
      day: '09',
      slug: 'london-riots-london',
    },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://embed.theguardian.com/x/embed/video/world/video/2015/sep/21/viola-davis-speech-2015-emmys-video',
  'https://embed.theguardian.com/embed/video/world/video/2015/sep/21/viola-davis-speech-2015-emmys-video/extra',
  'https://embed.theguardian.com/embed/video/society/2015/jun/18/superbugs',
  'https://embed.theguardian.com/EMBED/VIDEO/society/video/2015/jun/18/superbugs-la-mrsa-pigs-antibiotics-video',
  'http://www.guardian.co.uk/video/embed',
  'http://www.guardian.co.uk/uk/video/2011/aug/09/london-riots-london/json/extra',
  'https://evil.test/embed/video/world/video/2015/oct/08/syria-video',
  'https://embed.theguardian.com.evil.test/embed/video/world/video/2015/oct/08/syria-video',
  'http://embedded-video.guardianapps.co.uk/?a=false',
  'http://embedded-video.guardianapps.co.uk/?a=false&u=//evil.test/world/video/2013/mar/17/monster-eggs-miracle-chicken-china-video',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://embed.theguardian.com/embed/video/world/video/2015/oct/08/ashton-carter-nato-syria-video?autoplay=1',
    'https://embed.theguardian.com/embed/video/world/video/2015/oct/08/ashton-carter-nato-syria-video',
  ],
  [
    'http://embed.theguardian.com/embed/video/world/video/2015/oct/08/ashton-carter-nato-syria-video',
    'https://embed.theguardian.com/embed/video/world/video/2015/oct/08/ashton-carter-nato-syria-video',
  ],
  [
    'https://embed.theguardian.com/embed/video/Society/video/15/June/1st/superbugs_video',
    'https://embed.theguardian.com/embed/video/Society/video/15/June/1st/superbugs_video',
  ],
  [
    'https://embed.theguardian.com/embed/video/world/video/2020/jan/01/a%3Fb',
    'https://embed.theguardian.com/embed/video/world/video/2020/jan/01/a%3Fb',
  ],
  [
    'http://guardian.co.uk/uk/video/2011/aug/09/london-riots-london',
    'https://embed.theguardian.com/embed/video/uk/video/2011/aug/09/london-riots-london',
  ],
  [
    'http://guardian.co.uk/uk/video/2011/aug/09/london-riots-london/json',
    'https://embed.theguardian.com/embed/video/uk/video/2011/aug/09/london-riots-london',
  ],
  [
    'http://embedded-video.guardianapps.co.uk/?a=false&u=/politics/video/2014/feb/04/ukip-mep-gerard-batten-explosion-mosques-video',
    'https://embed.theguardian.com/embed/video/politics/video/2014/feb/04/ukip-mep-gerard-batten-explosion-mosques-video',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.theguardian.com/society/video/2015/jun/18/superbugs-la-mrsa-pigs-antibiotics-video',
    'https://embed.theguardian.com/embed/video/society/video/2015/jun/18/superbugs-la-mrsa-pigs-antibiotics-video',
  ],
  [
    'http://www.guardian.co.uk/uk/video/2011/aug/09/london-riots-london',
    'https://embed.theguardian.com/embed/video/uk/video/2011/aug/09/london-riots-london',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://embed.theguardian.com/embed/video/society/video/2015/jun/18/superbugs-la-mrsa-pigs-antibiotics-video',
    'https://www.theguardian.com/society/video/2015/jun/18/superbugs-la-mrsa-pigs-antibiotics-video',
  ],
  [
    'http://www.guardian.co.uk/uk/video/2011/aug/09/london-riots-london/json',
    'https://www.theguardian.com/uk/video/2011/aug/09/london-riots-london',
  ],
  [
    'http://embedded-video.guardianapps.co.uk/?a=false&u=/world/video/2013/sep/03/malala-yousafzai-opens-library-birmingham-video',
    'https://www.theguardian.com/world/video/2013/sep/03/malala-yousafzai-opens-library-birmingham-video',
  ],
]

describe('guardian', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(guardian, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(guardian.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(guardian, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(guardian.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(guardian, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(guardian, [value, expected], true)
    })
  })
})
