import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { geogebra } from './geogebra.js'

const embedCases: Array<EmbedCase> = [
  ['https://www.geogebra.org/calculator/rjz6fkdw?embed', 'material', { materialId: 'rjz6fkdw' }],
  ['https://www.geogebra.org/material/iframe/id/yqZMrWXI', 'material', { materialId: 'yqZMrWXI' }],
  ['https://tube.geogebra.org/material/iframe/id/417349', 'material', { materialId: '417349' }],
  ['http://tube.geogebra.org/material/simple/id/2327571', 'material', { materialId: '2327571' }],
  ['http://tube.geogebra.org/material/show/id/692835', 'material', { materialId: '692835' }],
  [
    'https://www.geogebra.org/m/NM8q9xuS',
    'material',
    { scheme: 'https', host: 'www.geogebra.org', materialId: 'NM8q9xuS' },
  ],
  ['https://www.geogebra.org/classic/gjencrn6?embed', 'material', { materialId: 'gjencrn6' }],
  ['https://www.geogebra.org/graphing/qhqxxhp9?embed', 'material', { materialId: 'qhqxxhp9' }],
  ['https://ggbm.at/zgf6xn7b', 'material', { materialId: 'zgf6xn7b' }],
  ['http://ggbtu.be/e279?w=980&h=584', 'material', { materialId: '279' }],
  [
    'https://www.geogebra.org/material/iframe/id/yqZMrWXI/width/500/height/400',
    'material',
    { materialId: 'yqZMrWXI' },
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
  'https://www.geogebra.org/calculator?embed',
  'https://www.geogebra.org/classic/?embed',
  'https://www.geogebra.org/classic/3d',
  'https://www.geogebra.org/classic/spreadsheet',
  'https://www.geogebra.org/scientific/embed',
  'https://geogebra.org.evil.test/material/iframe/id/yqZMrWXI',
  'https://evil.test/material/iframe/id/yqZMrWXI',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.geogebra.org/material/iframe/id/yqZMrWXI/width/500/height/400',
    'https://www.geogebra.org/calculator/yqZMrWXI?embed',
  ],
  [
    'https://geogebra.org/material/iframe/id/yqZMrWXI/width/500/height/400',
    'https://www.geogebra.org/calculator/yqZMrWXI?embed',
  ],
  [
    'https://www.geogebra.org/material/iframe/id/VgXvS7qM/width/775/height/424/border/888888/rc/false/ai/false/sdz/true/smb/false/stb/false/stbh/true/ld/false/sri/true/at/auto',
    'https://www.geogebra.org/calculator/VgXvS7qM?embed',
  ],
  [
    'https://www.geogebra.org/material/iframe/id/v3rTqP3n/border/888888/height/551/sri/true/width/839',
    'https://www.geogebra.org/calculator/v3rTqP3n?embed',
  ],
  ['https://www.geogebra.org/m/NM8q9xuS', 'https://www.geogebra.org/calculator/NM8q9xuS?embed'],
  [
    'https://www.geogebra.org/m/NM8q9xuS?utm_source=newsletter',
    'https://www.geogebra.org/calculator/NM8q9xuS?embed',
  ],
  [
    'https://www.geogebra.org/classic/gjencrn6?embed',
    'https://www.geogebra.org/calculator/gjencrn6?embed',
  ],
  [
    'https://www.geogebra.org/calculator/rjz6fkdw',
    'https://www.geogebra.org/calculator/rjz6fkdw?embed',
  ],
  [
    'https://www.geogebra.org/graphing/qhqxxhp9?embed',
    'https://www.geogebra.org/calculator/qhqxxhp9?embed',
  ],
  [
    'https://www.geogebra.org/geometry/mevu27cv?embed',
    'https://www.geogebra.org/calculator/mevu27cv?embed',
  ],
  [
    'https://www.geogebra.org/3d/g7nnpsyx?embed',
    'https://www.geogebra.org/calculator/g7nnpsyx?embed',
  ],
  ['https://www.geogebra.org/cas/jfr2kc6c', 'https://www.geogebra.org/calculator/jfr2kc6c?embed'],
  ['https://www.geogebra.org/notes/sfbqzvxm', 'https://www.geogebra.org/calculator/sfbqzvxm?embed'],
  [
    'https://tube.geogebra.org/material/iframe/id/417349',
    'https://www.geogebra.org/calculator/417349?embed',
  ],
  ['http://ggbtu.be/e279?w=980&h=584', 'https://www.geogebra.org/calculator/279?embed'],
  ['https://ggbm.at/zgf6xn7b', 'https://www.geogebra.org/calculator/zgf6xn7b?embed'],
  [
    'https://www.geogebra.org/calculator/rjz6fkdw?embed=true',
    'https://www.geogebra.org/calculator/rjz6fkdw?embed',
  ],
  [
    'https://www.geogebra.org/classic/gjencrn6?embed=1',
    'https://www.geogebra.org/calculator/gjencrn6?embed',
  ],
  [
    'https://www.geogebra.org/material/iframe/id/yqZMrWXI/width/500/height/400?embed=true',
    'https://www.geogebra.org/calculator/yqZMrWXI?embed',
  ],
  [
    'https://www.geogebra.org/classic/gjencrn6?lang=en&embed',
    'https://www.geogebra.org/calculator/gjencrn6?embed',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.geogebra.org/calculator/rjz6fkdw?embed', 'https://www.geogebra.org/m/rjz6fkdw'],
  [
    'https://www.geogebra.org/material/iframe/id/yqZMrWXI/width/500/height/400',
    'https://www.geogebra.org/m/yqZMrWXI',
  ],
]

const ownHostValues: Array<string> = [
  'https://www.geogebra.org/classic/gjencrn6?embed',
  'https://geogebra.org/material/iframe/id/yqZMrWXI/width/500/height/400',
  'https://tube.geogebra.org/material/iframe/id/417349',
  'https://ggbm.at/zgf6xn7b',
  'http://ggbtu.be/e279?w=980&h=584',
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

  it.each(ownHostValues)('should list the host of %s as its own', (value) => {
    expect(geogebra.isOwnHost(value)).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(geogebra, [value, key, params], true)
    })
  })
})
