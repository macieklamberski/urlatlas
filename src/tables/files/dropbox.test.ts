import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, FileCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { dropbox } from './dropbox.js'

const fileCases: Array<FileCase> = [
  [
    'https://www.dropbox.com/s/3ft7zsw1q68k6vd/Frankie.jpg?raw=1',
    'file',
    { scheme: 'https', token: '3ft7zsw1q68k6vd', name: 'Frankie.jpg' },
  ],
  [
    'https://www.dropbox.com/scl/fi/1sex8iivn7lskhc2hrx6r/20260109.jpg?rlkey=5l6jljdv58d1wk5cm9zq6qp42&raw=1',
    'file',
    {
      scheme: 'https',
      token: '1sex8iivn7lskhc2hrx6r',
      name: '20260109.jpg',
      rlkey: '5l6jljdv58d1wk5cm9zq6qp42',
    },
  ],
  [
    'https://dl.dropboxusercontent.com/s/3ft7zsw1q68k6vd/Frankie.jpg',
    'file',
    {
      scheme: 'https',
      host: 'dl.dropboxusercontent.com',
      token: '3ft7zsw1q68k6vd',
      name: 'Frankie.jpg',
    },
  ],
]

const refusedFileValues: Array<string> = [
  'https://www.dropbox.com/scl/fi/1sex8iivn7lskhc2hrx6r/20260109.jpg',
  'https://www.dropbox.com/home',
  'https://example.com/s/3ft7zsw1q68k6vd/Frankie.jpg',
]

const fileMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.dropbox.com/s/mo5o7g7b92zbtuk/640089.png?dl=0',
    'https://www.dropbox.com/s/mo5o7g7b92zbtuk/640089.png?raw=1',
  ],
  [
    'https://www.dropbox.com/scl/fi/o5u2uowze0gyk6k1p0xuw/CardCollecting.mp3?rlkey=fjd2myjz51e7z19qs22zlt1m0&st=8w2ld1yq&dl=0',
    'https://www.dropbox.com/scl/fi/o5u2uowze0gyk6k1p0xuw/CardCollecting.mp3?rlkey=fjd2myjz51e7z19qs22zlt1m0&raw=1',
  ],
  [
    'https://dl.dropbox.com/s/3ft7zsw1q68k6vd/Frankie.jpg',
    'https://www.dropbox.com/s/3ft7zsw1q68k6vd/Frankie.jpg?raw=1',
  ],
]

describe('dropbox', () => {
  it.each(fileCases)('should read %s as the %s file', (value, key, params) => {
    expectRead(dropbox, [value, key, params], false)
  })

  it.each(refusedFileValues)('should return undefined for %s', (value) => {
    expect(dropbox.readUrl(value)).toBeUndefined()
  })

  it.each(fileMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(dropbox, [value, expected], false)
  })
})
