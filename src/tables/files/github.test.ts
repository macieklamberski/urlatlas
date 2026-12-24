import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, FileCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { github } from './github.js'

const fileCases: Array<FileCase> = [
  [
    'https://raw.githubusercontent.com/alien70/InterntOfThings/master/images/0915_SiLabs_Table2.gif',
    'repo',
    {
      scheme: 'https',
      owner: 'alien70',
      repo: 'InterntOfThings',
      branch: 'master',
      path: ['images', '0915_SiLabs_Table2.gif'],
    },
  ],
  [
    'https://github.com/potterwhite/potterwhite.github.io/blob/hugo_docsy/2024/September/qml_poor_performance_compare_5and6_h264.mp4',
    'repo',
    {
      scheme: 'https',
      owner: 'potterwhite',
      repo: 'potterwhite.github.io',
      branch: 'hugo_docsy',
      path: ['2024', 'September', 'qml_poor_performance_compare_5and6_h264.mp4'],
    },
  ],
]

const refusedFileValues: Array<string> = [
  'https://github.com/alien70/InterntOfThings',
  'https://github.com/alien70/InterntOfThings/tree/master/images',
  'https://gitlab.com/alien70/InterntOfThings/blob/master/images/0915_SiLabs_Table2.gif',
]

const fileMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://github.com/alien70/InterntOfThings/blob/master/images/0915_SiLabs_Table2.gif?raw=true',
    'https://raw.githubusercontent.com/alien70/InterntOfThings/master/images/0915_SiLabs_Table2.gif',
  ],
  [
    'https://github.com/alien70/InterntOfThings/raw/master/images/0915_SiLabs_Table2.gif',
    'https://raw.githubusercontent.com/alien70/InterntOfThings/master/images/0915_SiLabs_Table2.gif',
  ],
]

describe('github', () => {
  it.each(fileCases)('should read %s as the %s file', (value, key, params) => {
    expectRead(github, [value, key, params], false)
  })

  it.each(refusedFileValues)('should return undefined for %s', (value) => {
    expect(github.readUrl(value)).toBeUndefined()
  })

  it.each(fileMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(github, [value, expected], false)
  })
})
