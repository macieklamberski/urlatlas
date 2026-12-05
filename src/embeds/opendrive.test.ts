import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { opendrive } from './opendrive.js'

const playerCases: Array<PlayerCase> = [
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

const edgePlayerCases: Array<PlayerCase> = [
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

const refusedPlayerValues: Array<string> = [
  'https://www.opendrive.com/clip/NDZfOTg5NzkzOF9iYXhEWQ',
  'https://www.opendrive.com/download/OTdfODE2MDkxODJfaFZ0d20?folder_id=OTdfNzA1NjM3NF9zOTJnOA',
  'https://www.opendrive.com/player',
  'https://www.opendrive.com/player/NDZfOTg5NzkzOF9iYXhEWQ/extra',
  'https://web.opendrive.com/api/v1/download/file.json/NDZfOTg5NzkzOF9iYXhEWQ?inline=1',
  'https://evil.test/player/NDZfMjc4OTU5MTVfRTB5SUE',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.opendrive.com/listen/NF8xMDAwNzE0MDdfM2dnQ20',
    'https://www.opendrive.com/player/NF8xMDAwNzE0MDdfM2dnQ20',
  ],
  [
    'https://www.opendrive.com/player/NDZfOTg5NzkzOF9iYXhEWQ?autoplay=1&utm_source=x',
    'https://www.opendrive.com/player/NDZfOTg5NzkzOF9iYXhEWQ',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.opendrive.com/player/NDZfOTg5NzkzOF9iYXhEWQ/',
    'https://www.opendrive.com/player/NDZfOTg5NzkzOF9iYXhEWQ',
  ],
  [
    'https://www.opendrive.com/PLAYER/NDZfOTg5NzkzOF9iYXhEWQ',
    'https://www.opendrive.com/player/NDZfOTg5NzkzOF9iYXhEWQ',
  ],
]

describe('opendrive', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(opendrive, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(opendrive.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(opendrive, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(opendrive, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(opendrive, [value, expected], true)
    })
  })
})
