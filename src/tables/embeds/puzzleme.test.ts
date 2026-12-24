import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { puzzleme } from './puzzleme.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://puzzleme.amuselabs.com/pmm/crossword?id=e9f5e4db&set=66ec9635ecbe3d3edf3a74bfe0bdbefbd90f7186bb71b1a7f9adb80dda3a06c7&embed=1',
    'puzzle',
    {
      kind: 'crossword',
      id: 'e9f5e4db',
      set: '66ec9635ecbe3d3edf3a74bfe0bdbefbd90f7186bb71b1a7f9adb80dda3a06c7',
    },
  ],
  [
    'https://amuselabs.com/pmm/wordsearch?id=e6a595e2&set=49ddb4785d8a7ccce44bf0bed910cb3b7a6381e27d9d9b450000ad33e7dc1593&embed=1',
    'puzzle',
    {
      scheme: 'https',
      host: 'amuselabs.com',
      kind: 'wordsearch',
      id: 'e6a595e2',
      set: '49ddb4785d8a7ccce44bf0bed910cb3b7a6381e27d9d9b450000ad33e7dc1593',
    },
  ],
  [
    'https://www.amuselabs.com/pmm/crossword?id=e9f5e4db&set=66ec9635ecbe3d3edf3a74bfe0bdbefbd90f7186bb71b1a7f9adb80dda3a06c7',
    'puzzle',
    {
      scheme: 'https',
      host: 'www.amuselabs.com',
      kind: 'crossword',
      id: 'e9f5e4db',
      set: '66ec9635ecbe3d3edf3a74bfe0bdbefbd90f7186bb71b1a7f9adb80dda3a06c7',
    },
  ],
  [
    'https://puzzleme.amuselabs.com/pmm/cross%2Fword?id=54602d16&set=5af39ea5bb2b35a56ac4bd3ce390f334711dcd7db2135f17dcababdeae256d48',
    'puzzle',
    {
      scheme: 'https',
      host: 'puzzleme.amuselabs.com',
      kind: 'cross/word',
      id: '54602d16',
      set: '5af39ea5bb2b35a56ac4bd3ce390f334711dcd7db2135f17dcababdeae256d48',
    },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://puzzleme.amuselabs.com/pmm/crossword?id=e9f5e4db&embed=1',
  'https://puzzleme.amuselabs.com/pmm/crossword?set=66ec9635ecbe3d3edf3a74bfe0bdbefbd90f7186bb71b1a7f9adb80dda3a06c7&embed=1',
  'https://puzzleme.amuselabs.com/x/pmm/crossword?id=e9f5e4db&set=66ec9635ecbe3d3edf3a74bfe0bdbefbd90f7186bb71b1a7f9adb80dda3a06c7',
  'https://puzzleme.amuselabs.com/pmm/crossword/extra?id=e9f5e4db&set=66ec9635ecbe3d3edf3a74bfe0bdbefbd90f7186bb71b1a7f9adb80dda3a06c7',
  'https://puzzleme.amuselabs.com/PMM/CROSSWORD?id=e9f5e4db&set=66ec9635ecbe3d3edf3a74bfe0bdbefbd90f7186bb71b1a7f9adb80dda3a06c7',
  'https://puzzleme.amuselabs.com/pmm/crossword/?id=e9f5e4db&set=66ec9635ecbe3d3edf3a74bfe0bdbefbd90f7186bb71b1a7f9adb80dda3a06c7',
  'https://cdn3.amuselabs.com/pmm/crossword?id=e9f5e4db&set=atlantic&embed=1',
  'https://app.amuselabs.com/app/crossword?id=557ec78f&set=postcall-x&embed=1',
  'https://puzzleme.amuselabs.com/pmm/js/puzzleme-embed.js',
  'https://evil.test/pmm/crossword?id=e9f5e4db&set=66ec9635ecbe3d3edf3a74bfe0bdbefbd90f7186bb71b1a7f9adb80dda3a06c7&embed=1',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://amuselabs.com/pmm/crossword?id=e9f5e4db&set=66ec9635ecbe3d3edf3a74bfe0bdbefbd90f7186bb71b1a7f9adb80dda3a06c7&embed=1',
    'https://puzzleme.amuselabs.com/pmm/crossword?id=e9f5e4db&set=66ec9635ecbe3d3edf3a74bfe0bdbefbd90f7186bb71b1a7f9adb80dda3a06c7&embed=1',
  ],
  [
    'http://www.amuselabs.com/pmm/crossword?id=e9f5e4db&set=66ec9635ecbe3d3edf3a74bfe0bdbefbd90f7186bb71b1a7f9adb80dda3a06c7&embed=1',
    'https://puzzleme.amuselabs.com/pmm/crossword?id=e9f5e4db&set=66ec9635ecbe3d3edf3a74bfe0bdbefbd90f7186bb71b1a7f9adb80dda3a06c7&embed=1',
  ],
  [
    'https://puzzleme.amuselabs.com/pmm/crossword?id=e9f5e4db&set=66ec9635ecbe3d3edf3a74bfe0bdbefbd90f7186bb71b1a7f9adb80dda3a06c7',
    'https://puzzleme.amuselabs.com/pmm/crossword?id=e9f5e4db&set=66ec9635ecbe3d3edf3a74bfe0bdbefbd90f7186bb71b1a7f9adb80dda3a06c7&embed=1',
  ],
  [
    'https://amuselabs.com/pmm/crossword?id=5b2817d0&set=66ec9635ecbe3d3edf3a74bfe0bdbefbd90f7186bb71b1a7f9adb80dda3a06c7&embed=1&compact=1&maxCols=2&utm_source=blog',
    'https://puzzleme.amuselabs.com/pmm/crossword?id=5b2817d0&set=66ec9635ecbe3d3edf3a74bfe0bdbefbd90f7186bb71b1a7f9adb80dda3a06c7&embed=1',
  ],
  [
    'https://puzzleme.amuselabs.com/pmm/crossword?set=66ec9635ecbe3d3edf3a74bfe0bdbefbd90f7186bb71b1a7f9adb80dda3a06c7&id=e9f5e4db',
    'https://puzzleme.amuselabs.com/pmm/crossword?id=e9f5e4db&set=66ec9635ecbe3d3edf3a74bfe0bdbefbd90f7186bb71b1a7f9adb80dda3a06c7&embed=1',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://puzzleme.amuselabs.com/pmm/crossword?id=e9f5e4db&set=66ec9635ecbe3d3edf3a74bfe0bdbefbd90f7186bb71b1a7f9adb80dda3a06c7&embed=1',
    'https://puzzleme.amuselabs.com/pmm/crossword?id=e9f5e4db&set=66ec9635ecbe3d3edf3a74bfe0bdbefbd90f7186bb71b1a7f9adb80dda3a06c7',
  ],
]

describe('puzzleme', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(puzzleme, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(puzzleme.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(puzzleme, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(puzzleme.getPageUrl(value)).toBe(expected)
  })
})
