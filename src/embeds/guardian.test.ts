import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { guardian } from './guardian.js'

const playerCases: Array<PlayerCase> = [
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
]

const edgePlayerCases: Array<PlayerCase> = [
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
]

const refusedPlayerValues: Array<string> = [
  'https://embed.theguardian.com/x/embed/video/world/video/2015/sep/21/viola-davis-speech-2015-emmys-video',
  'https://embed.theguardian.com/embed/video/world/video/2015/sep/21/viola-davis-speech-2015-emmys-video/extra',
  'https://embed.theguardian.com/embed/video/society/2015/jun/18/superbugs',
  'https://embed.theguardian.com/EMBED/VIDEO/society/video/2015/jun/18/superbugs-la-mrsa-pigs-antibiotics-video',
  'http://www.guardian.co.uk/video/embed',
  'https://evil.test/embed/video/world/video/2015/oct/08/syria-video',
  'https://embed.theguardian.com.evil.test/embed/video/world/video/2015/oct/08/syria-video',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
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
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.theguardian.com/society/video/2015/jun/18/superbugs-la-mrsa-pigs-antibiotics-video',
    'https://embed.theguardian.com/embed/video/society/video/2015/jun/18/superbugs-la-mrsa-pigs-antibiotics-video',
  ],
  [
    'http://www.guardian.co.uk/uk/video/2011/aug/09/london-riots-london',
    'https://embed.theguardian.com/embed/video/uk/video/2011/aug/09/london-riots-london',
  ],
]

describe('guardian', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(guardian, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(guardian.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(guardian, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(guardian, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(guardian, [value, expected], true)
    })
  })
})
