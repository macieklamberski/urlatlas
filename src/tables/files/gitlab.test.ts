import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, FileCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { gitlab } from './gitlab.js'

const fileCases: Array<FileCase> = [
  [
    'https://gitlab.com/flagtism/Extra-Flags-for-4chan/-/raw/master/misc/about-4chan-flags.png',
    'branch',
    {
      scheme: 'https',
      host: 'gitlab.com',
      project: ['flagtism', 'Extra-Flags-for-4chan'],
      branch: 'master',
      file: ['misc', 'about-4chan-flags.png'],
    },
  ],
]

const refusedFileValues: Array<string> = [
  'https://gitlab.com/flagtism/Extra-Flags-for-4chan/-/tree/master/misc',
  'https://gitlab.com/flagtism/Extra-Flags-for-4chan',
]

const fileMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://gitlab.com/caliu-cat/www.caliu.cat/-/blob/main/content/post/cartell_dlp2026v0.png',
    'https://gitlab.com/caliu-cat/www.caliu.cat/-/raw/main/content/post/cartell_dlp2026v0.png',
  ],
]

describe('gitlab', () => {
  it.each(fileCases)('should read %s as the %s file', (value, key, params) => {
    expectRead(gitlab, [value, key, params], false)
  })

  it.each(refusedFileValues)('should return undefined for %s', (value) => {
    expect(gitlab.readUrl(value)).toBeUndefined()
  })

  it.each(fileMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(gitlab, [value, expected], false)
  })
})
