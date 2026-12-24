import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { opendrive } from './opendrive.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://www.opendrive.com/player/NDZfOTg5NzkzOF9iYXhEWQ',
    'file',
    { id: 'NDZfOTg5NzkzOF9iYXhEWQ' },
  ],
  ['https://www.opendrive.com/player/244922425_vL40Z', 'file', { id: '244922425_vL40Z' }],
  [
    'https://www.opendrive.com/listen/NF8xMDAwNzE0MDdfM2dnQ20',
    'file',
    { id: 'NF8xMDAwNzE0MDdfM2dnQ20' },
  ],
  [
    'https://www.opendrive.com/player/NDZfOTg5NzkzOF9iYXhEWQ?autoplay=1&utm_source=x',
    'file',
    { id: 'NDZfOTg5NzkzOF9iYXhEWQ' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://www.opendrive.com/player/NDZfOTg5NzkzOF9iYXhEWQ/',
    'file',
    { id: 'NDZfOTg5NzkzOF9iYXhEWQ' },
  ],
  [
    'https://www.opendrive.com/PLAYER/NDZfOTg5NzkzOF9iYXhEWQ',
    'file',
    { id: 'NDZfOTg5NzkzOF9iYXhEWQ' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://www.opendrive.com/clip/NDZfOTg5NzkzOF9iYXhEWQ',
  'https://www.opendrive.com/download/OTdfODE2MDkxODJfaFZ0d20?folder_id=OTdfNzA1NjM3NF9zOTJnOA',
  'https://www.opendrive.com/player',
  'https://www.opendrive.com/player/NDZfOTg5NzkzOF9iYXhEWQ/extra',
  'https://web.opendrive.com/api/v1/download/file.json/NDZfOTg5NzkzOF9iYXhEWQ?inline=1',
  'https://evil.test/player/NDZfMjc4OTU5MTVfRTB5SUE',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.opendrive.com/listen/NF8xMDAwNzE0MDdfM2dnQ20',
    'https://www.opendrive.com/player/NF8xMDAwNzE0MDdfM2dnQ20',
  ],
  [
    'https://www.opendrive.com/player/NDZfOTg5NzkzOF9iYXhEWQ?autoplay=1&utm_source=x',
    'https://www.opendrive.com/player/NDZfOTg5NzkzOF9iYXhEWQ',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.opendrive.com/player/NDZfOTg5NzkzOF9iYXhEWQ/',
    'https://www.opendrive.com/player/NDZfOTg5NzkzOF9iYXhEWQ',
  ],
  [
    'https://www.opendrive.com/PLAYER/NDZfOTg5NzkzOF9iYXhEWQ',
    'https://www.opendrive.com/player/NDZfOTg5NzkzOF9iYXhEWQ',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.opendrive.com/player/NDZfOTg5NzkzOF9iYXhEWQ',
    'https://od.lk/f/NDZfOTg5NzkzOF9iYXhEWQ',
  ],
]

describe('opendrive', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(opendrive, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(opendrive.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(opendrive, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(opendrive.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(opendrive, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(opendrive, [value, expected], true)
    })
  })
})
