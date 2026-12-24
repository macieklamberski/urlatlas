import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { geogebra } from './geogebra.js'

const embedCases: Array<EmbedCase> = [
  ['https://www.geogebra.org/material/iframe/id/yqZMrWXI', 'material', { materialId: 'yqZMrWXI' }],
  [
    'https://www.geogebra.org/material/iframe/id/yqZMrWXI/width/500/height/400',
    'material',
    { materialId: 'yqZMrWXI', width: '500', height: '400' },
  ],
  [
    'https://geogebra.org/material/iframe/id/yqZMrWXI/width/500/height/400',
    'material',
    {
      scheme: 'https',
      host: 'geogebra.org',
      materialId: 'yqZMrWXI',
      width: '500',
      height: '400',
    },
  ],
  [
    'https://tube.geogebra.org/material/iframe/id/417349',
    'material',
    { scheme: 'https', host: 'tube.geogebra.org', materialId: '417349' },
  ],
  [
    'http://tube.geogebra.org/material/simple/id/2327571',
    'material',
    { scheme: 'http', host: 'tube.geogebra.org', materialId: '2327571' },
  ],
  [
    'http://tube.geogebra.org/material/show/id/692835',
    'material',
    { scheme: 'http', host: 'tube.geogebra.org', materialId: '692835' },
  ],
  [
    'https://www.geogebra.org/m/NM8q9xuS',
    'material',
    { scheme: 'https', host: 'www.geogebra.org', materialId: 'NM8q9xuS' },
  ],
  [
    'https://www.geogebra.org/classic/gjencrn6?embed',
    'material',
    { scheme: 'https', host: 'www.geogebra.org', materialId: 'gjencrn6' },
  ],
  ['https://ggbm.at/zgf6xn7b', 'material', { materialId: 'zgf6xn7b' }],
  ['http://ggbtu.be/e279?w=980&h=584', 'material', { materialId: '279' }],
  [
    'https://www.geogebra.org/material/iframe/id/yqZMrWXI/width/500/height/400/border/eeeeee/rc/false',
    'material',
    {
      scheme: 'https',
      host: 'www.geogebra.org',
      materialId: 'yqZMrWXI',
      width: '500',
      height: '400',
    },
  ],
  [
    'https://www.geogebra.org/material/iframe/id/yqZMrWXI/border/888888/height/551/sri/true/width/839',
    'material',
    {
      scheme: 'https',
      host: 'www.geogebra.org',
      materialId: 'yqZMrWXI',
      before: ['border', '888888'],
      height: '551',
      between: ['sri', 'true'],
      width: '839',
    },
  ],
  [
    'https://www.geogebra.org/material/iframe/id/yqZMrWXI/height/551/width/839',
    'material',
    {
      scheme: 'https',
      host: 'www.geogebra.org',
      materialId: 'yqZMrWXI',
      height: '551',
      width: '839',
    },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://www.geogebra.org/M/NM8q9xuS',
    'material',
    { scheme: 'https', host: 'www.geogebra.org', materialId: 'NM8q9xuS' },
  ],
  ['https://www.geogebra.org/material/IFRAME/id/yqZMrWXI', 'material', { materialId: 'yqZMrWXI' }],
]

const refusedEmbedValues: Array<string> = [
  'https://www.geogebra.org/material/iframe/id',
  'https://www.geogebra.org/material/xyz/id/yqZMrWXI',
  'https://www.geogebra.org/material/iframe/width/500/id/yqZMrWXI',
  'https://www.geogebra.org/x/material/iframe/id/yqZMrWXI',
  'https://www.geogebra.org/m',
  'https://www.geogebra.org/m/NM8q9xuS/extra',
  'https://www.geogebra.org/classic/gjencrn6/extra',
  'https://www.geogebra.org/calculator',
  'https://geogebra.org.evil.test/material/iframe/id/yqZMrWXI',
  'https://evil.test/material/iframe/id/yqZMrWXI',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.geogebra.org/material/iframe/id/yqZMrWXI/width/500/height/400',
    'https://www.geogebra.org/material/iframe/id/yqZMrWXI/width/500/height/400',
  ],
  [
    'https://geogebra.org/material/iframe/id/yqZMrWXI/width/500/height/400',
    'https://www.geogebra.org/material/iframe/id/yqZMrWXI/width/500/height/400',
  ],
  ['https://www.geogebra.org/m/NM8q9xuS', 'https://www.geogebra.org/material/iframe/id/NM8q9xuS'],
  [
    'https://www.geogebra.org/m/NM8q9xuS?utm_source=newsletter',
    'https://www.geogebra.org/material/iframe/id/NM8q9xuS',
  ],
  [
    'https://www.geogebra.org/classic/gjencrn6?embed',
    'https://www.geogebra.org/material/iframe/id/gjencrn6',
  ],
  [
    'https://tube.geogebra.org/material/iframe/id/417349',
    'https://www.geogebra.org/material/iframe/id/417349',
  ],
  ['http://ggbtu.be/e279?w=980&h=584', 'https://www.geogebra.org/material/iframe/id/279'],
  ['https://ggbm.at/zgf6xn7b', 'https://www.geogebra.org/material/iframe/id/zgf6xn7b'],
  [
    'https://www.geogebra.org/material/iframe/id/yqZMrWXI/width/500/height/400/border/eeeeee/rc/false',
    'https://www.geogebra.org/material/iframe/id/yqZMrWXI/width/500/height/400',
  ],
  [
    'https://www.geogebra.org/material/iframe/id/VgXvS7qM/width/775/height/424/border/888888/rc/false/ai/false/sdz/true/smb/false/stb/false/stbh/true/ld/false/sri/true/at/auto',
    'https://www.geogebra.org/material/iframe/id/VgXvS7qM/width/775/height/424',
  ],
  [
    'https://www.geogebra.org/material/iframe/id/yqZMrWXI/border/888888/height/551/sri/true/width/839',
    'https://www.geogebra.org/material/iframe/id/yqZMrWXI/width/839/height/551',
  ],
  [
    'https://www.geogebra.org/material/iframe/id/yqZMrWXI/ai/false/height/551/width/839',
    'https://www.geogebra.org/material/iframe/id/yqZMrWXI/width/839/height/551',
  ],
  [
    'https://www.geogebra.org/material/iframe/id/yqZMrWXI/height/551/sri/true/width/839',
    'https://www.geogebra.org/material/iframe/id/yqZMrWXI/width/839/height/551',
  ],
  [
    'https://www.geogebra.org/material/iframe/id/yqZMrWXI/width/839/border/888888',
    'https://www.geogebra.org/material/iframe/id/yqZMrWXI',
  ],
  [
    'https://www.geogebra.org/material/iframe/id/yqZMrWXI/height/551/border/888888',
    'https://www.geogebra.org/material/iframe/id/yqZMrWXI',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.geogebra.org/material/iframe/id/yqZMrWXI/width/500/height/400',
    'https://www.geogebra.org/m/yqZMrWXI',
  ],
  ['https://www.geogebra.org/material/iframe/id/yqZMrWXI', 'https://www.geogebra.org/m/yqZMrWXI'],
]

describe('geogebra', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(geogebra, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(geogebra.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(geogebra, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(geogebra.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(geogebra, [value, key, params], true)
    })
  })
})
