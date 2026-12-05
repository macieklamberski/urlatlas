import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { bookcreator } from './bookcreator.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://read.bookcreator.com/i7TKTVIHuTh4CBMseB6llwnuFI63/JbtbBrj2S9O3iGlDIsSzrg',
    'book',
    { userId: 'i7TKTVIHuTh4CBMseB6llwnuFI63', bookId: 'JbtbBrj2S9O3iGlDIsSzrg' },
  ],
  [
    'https://read.bookcreator.com/xq2QEa6hORbVFbcsCM7OdISL8-vKvZyy5fnfCFrm1mo/sQxGHPTwQy-5AqpLG-77SA',
    'book',
    { userId: 'xq2QEa6hORbVFbcsCM7OdISL8-vKvZyy5fnfCFrm1mo', bookId: 'sQxGHPTwQy-5AqpLG-77SA' },
  ],
  [
    'https://read.bookcreator.com/i7TKTVIHuTh4CBMseB6llwnuFI63/JbtbBrj2S9O3iGlDIsSzrg/uG4aIUj8QLO6UpiL3TSTXw-right',
    'book',
    {
      userId: 'i7TKTVIHuTh4CBMseB6llwnuFI63',
      bookId: 'JbtbBrj2S9O3iGlDIsSzrg',
      pageId: 'uG4aIUj8QLO6UpiL3TSTXw-right',
    },
  ],
  ['https://read.bookcreator.com/..%2Fx/y%3Fz', 'book', { userId: '../x', bookId: 'y?z' }],
  [
    'https://read.bookcreator.com/library/-NaBcDeF123',
    'book',
    { userId: 'library', bookId: '-NaBcDeF123' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://read.bookcreator.com/i7TKTVIHuTh4CBMseB6llwnuFI63/JbtbBrj2S9O3iGlDIsSzrg/',
    'book',
    { userId: 'i7TKTVIHuTh4CBMseB6llwnuFI63', bookId: 'JbtbBrj2S9O3iGlDIsSzrg' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://read.bookcreator.com/',
  'https://read.bookcreator.com/i7TKTVIHuTh4CBMseB6llwnuFI63',
  'https://assets.api.bookcreator.com/i7TKTVIHuTh4CBMseB6llwnuFI63/books/JbtbBrj2S9O3iGlDIsSzrg/cover/share',
  'https://evil.test/i7TKTVIHuTh4CBMseB6llwnuFI63/JbtbBrj2S9O3iGlDIsSzrg',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'http://read.bookcreator.com/i7TKTVIHuTh4CBMseB6llwnuFI63/JbtbBrj2S9O3iGlDIsSzrg?utm_source=newsletter',
    'https://read.bookcreator.com/i7TKTVIHuTh4CBMseB6llwnuFI63/JbtbBrj2S9O3iGlDIsSzrg',
  ],
  [
    'https://read.bookcreator.com/i4ezNipKEjZsQyGcJDdU6xFivW13/2kdDcHfHSeCE_mbZW1JZ7w#?secret=6eMBTpxZ0f',
    'https://read.bookcreator.com/i4ezNipKEjZsQyGcJDdU6xFivW13/2kdDcHfHSeCE_mbZW1JZ7w',
  ],
  [
    'https://read.bookcreator.com/i4ezNipKEjZsQyGcJDdU6xFivW13/2kdDcHfHSeCE_mbZW1JZ7w?nopreview',
    'https://read.bookcreator.com/i4ezNipKEjZsQyGcJDdU6xFivW13/2kdDcHfHSeCE_mbZW1JZ7w',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://read.bookcreator.com/i7TKTVIHuTh4CBMseB6llwnuFI63/JbtbBrj2S9O3iGlDIsSzrg/',
    'https://read.bookcreator.com/i7TKTVIHuTh4CBMseB6llwnuFI63/JbtbBrj2S9O3iGlDIsSzrg',
  ],
]

describe('bookcreator', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(bookcreator, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(bookcreator.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(bookcreator, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(bookcreator, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(bookcreator, [value, expected], true)
    })
  })
})
