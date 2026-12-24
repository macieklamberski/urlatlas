import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { pbs } from './pbs.js'

const embedCases: Array<EmbedCase> = [
  ['https://player.pbs.org/viralplayer/3005825044/', 'viral', { id: '3005825044' }],
  [
    'https://player.pbs.org/widget/partnerplayer/2365866769/?start=0&end=0&chapterbar=false&endscreen=false',
    'widget',
    { id: '2365866769', start: '0', end: '0' },
  ],
  [
    'https://player.pbs.org/partnerplayer/Nt5uxMIZd-YQIx5g14yatg==/',
    'partner',
    { slug: 'Nt5uxMIZd-YQIx5g14yatg==' },
  ],
  [
    'https://video.wttw.com/widget/partnerplayer/2365620920/?player=WTTW&autoplay=false',
    'widget',
    { scheme: 'https', host: 'video.wttw.com', id: '2365620920' },
  ],
  [
    'https://video.wttw.com/partnerplayer/P1LNliE4bb0nHUYPQmo1Ig==/?start=0&end=0&callsign=WTTW',
    'partner',
    {
      scheme: 'https',
      host: 'video.wttw.com',
      slug: 'P1LNliE4bb0nHUYPQmo1Ig==',
      start: '0',
      end: '0',
    },
  ],
  ['http://video.pbs.org/videoPlayerInfo/2296255481', 'viral', { id: '2296255481' }],
  [
    'http://video.pbs.org/videoinfo/4NNV3qAO5mfQ_x-7ruXhEw==/?player=PBS_Partner_Player_v2',
    'partner',
    { slug: '4NNV3qAO5mfQ_x-7ruXhEw==' },
  ],
  [
    'https://video.rmpbs.org/widget/partnerplayer/2365620920/',
    'widget',
    { scheme: 'https', host: 'video.rmpbs.org', id: '2365620920' },
  ],
  [
    'https://video.unctv.org/widget/partnerplayer/2365620920/',
    'widget',
    { scheme: 'https', host: 'video.unctv.org', id: '2365620920' },
  ],
  [
    'https://video.whyy.org/widget/partnerplayer/2365620920/',
    'widget',
    { scheme: 'https', host: 'video.whyy.org', id: '2365620920' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'http://video.pbs.org/viralplayer/1506734069',
    'viral',
    { scheme: 'http', host: 'video.pbs.org', id: '1506734069' },
  ],
  [
    'http://watch.weta.org/viralplayer/2365460485',
    'viral',
    { scheme: 'http', host: 'watch.weta.org', id: '2365460485' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://player.pbs.org/viralplayer/',
  'https://player.pbs.org/viralplayer/3005825044/captions/',
  'https://player.pbs.org/ViralPlayer/3005825044/',
  'https://video.wttw.com/videoclip/3011411426/',
  'https://player.pbs.org.evil.test/viralplayer/3005825044/',
  'https://evil.test/viralplayer/3005825044/',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://player.pbs.org/viralplayer/3005825044/?utm_source=feed&autoplay=true&muted=true&topbar=false',
    'https://player.pbs.org/viralplayer/3005825044/',
  ],
  [
    'https://player.pbs.org/viralplayer/3005825044/?start=30&end=36&chapter=2',
    'https://player.pbs.org/viralplayer/3005825044/?start=30&end=36&chapter=2',
  ],
  [
    'https://video.wttw.com/widget/partnerplayer/2365620920/?player=WTTW&autoplay=false',
    'https://player.pbs.org/widget/partnerplayer/2365620920/',
  ],
  [
    'https://video.wttw.com/partnerplayer/P1LNliE4bb0nHUYPQmo1Ig==/?start=0&end=0&callsign=WTTW',
    'https://player.pbs.org/partnerplayer/P1LNliE4bb0nHUYPQmo1Ig==/?start=0&end=0',
  ],
  [
    'http://video.pbs.org/videoPlayerInfo/2296255481',
    'https://player.pbs.org/viralplayer/2296255481/',
  ],
  [
    'http://video.pbs.org/videoinfo/4NNV3qAO5mfQ_x-7ruXhEw==/?player=PBS_Partner_Player_v2',
    'https://player.pbs.org/partnerplayer/4NNV3qAO5mfQ_x-7ruXhEw==/',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['http://video.pbs.org/viralplayer/1506734069', 'https://player.pbs.org/viralplayer/1506734069/'],
  [
    'http://video.nhptv.org/viralplayer/2365080744',
    'https://player.pbs.org/viralplayer/2365080744/',
  ],
]

describe('pbs', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(pbs, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(pbs.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(pbs, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(pbs, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(pbs, [value, expected], true)
    })
  })
})
