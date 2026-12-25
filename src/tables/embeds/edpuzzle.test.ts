import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { edpuzzle } from './edpuzzle.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://edpuzzle.com/embed/media/6a02db2a2e07ce2bfdfdd2d4',
    'lesson',
    { mediaId: '6a02db2a2e07ce2bfdfdd2d4' },
  ],
  [
    'https://edpuzzle.com/embed/media/6723ebb61b7162c9aaaf3a9d/extra',
    'lesson',
    { mediaId: '6723ebb61b7162c9aaaf3a9d' },
  ],
  [
    'https://edpuzzle.com/embed/m/6723ebb61b7162c9aaaf3a9d',
    'lesson',
    { mediaId: '6723ebb61b7162c9aaaf3a9d' },
  ],
  [
    'https://edpuzzle.com/media/6723ebb61b7162c9aaaf3a9d',
    'lesson',
    { mediaId: '6723ebb61b7162c9aaaf3a9d' },
  ],
  [
    'https://edpuzzle.com/media/6723ebb61b7162c9aaaf3a9d/extra',
    'lesson',
    { mediaId: '6723ebb61b7162c9aaaf3a9d' },
  ],
  [
    'https://edpuzzle.com/embed/assignments/661c4972b10f47a72e265bfd/watch',
    'assignment',
    { assignmentId: '661c4972b10f47a72e265bfd' },
  ],
  [
    'https://edpuzzle.com/embed/assignments/661c4972b10f47a72e265bfd',
    'assignment',
    { assignmentId: '661c4972b10f47a72e265bfd' },
  ],
  [
    'https://edpuzzle.com/assignments/661c4972b10f47a72e265bfd/watch',
    'assignment',
    { assignmentId: '661c4972b10f47a72e265bfd' },
  ],
  [
    'https://edpuzzle.com/assignments/661c4972b10f47a72e265bfd',
    'assignment',
    { assignmentId: '661c4972b10f47a72e265bfd' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://www.edpuzzle.com/embed/media/6723ebb61b7162c9aaaf3a9d',
    'lesson',
    { mediaId: '6723ebb61b7162c9aaaf3a9d' },
  ],
  [
    'https://edpuzzle.com/embed/media/6723ebb61b7162c9aaaf3a9d/',
    'lesson',
    { mediaId: '6723ebb61b7162c9aaaf3a9d' },
  ],
  [
    'https://edpuzzle.com/Embed/Media/6723ebb61b7162c9aaaf3a9d',
    'lesson',
    { mediaId: '6723ebb61b7162c9aaaf3a9d' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://edpuzzle.com/',
  'https://edpuzzle.com/embed',
  'https://edpuzzle.com/embed/media/',
  'https://edpuzzle.com/embed/6723ebb61b7162c9aaaf3a9d',
  'https://edpuzzle.com/assignments/',
  'https://edpuzzle.com/x/embed/media/6723ebb61b7162c9aaaf3a9d',
  'https://support.edpuzzle.com/embed/media/6723ebb61b7162c9aaaf3a9d',
  'https://evil.test/embed/media/6723ebb61b7162c9aaaf3a9d',
  'https://edpuzzle.com.evil.test/embed/media/6723ebb61b7162c9aaaf3a9d',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://edpuzzle.com/embed/media/6723ebb61b7162c9aaaf3a9d?utm_source=feed',
    'https://edpuzzle.com/embed/media/6723ebb61b7162c9aaaf3a9d',
  ],
  [
    'http://edpuzzle.com/embed/media/6723ebb61b7162c9aaaf3a9d',
    'https://edpuzzle.com/embed/media/6723ebb61b7162c9aaaf3a9d',
  ],
  [
    'https://edpuzzle.com/embed/media/57010caf8ad0ee3941a330f9#?secret=ppl3nJzEen',
    'https://edpuzzle.com/embed/media/57010caf8ad0ee3941a330f9',
  ],
  [
    'https://edpuzzle.com/embed/m/6723ebb61b7162c9aaaf3a9d',
    'https://edpuzzle.com/embed/media/6723ebb61b7162c9aaaf3a9d',
  ],
  [
    'https://edpuzzle.com/media/6723ebb61b7162c9aaaf3a9d',
    'https://edpuzzle.com/embed/media/6723ebb61b7162c9aaaf3a9d',
  ],
  [
    'https://edpuzzle.com/embed/assignments/661c4972b10f47a72e265bfd',
    'https://edpuzzle.com/embed/assignments/661c4972b10f47a72e265bfd/watch',
  ],
  [
    'https://edpuzzle.com/assignments/661c4972b10f47a72e265bfd/watch',
    'https://edpuzzle.com/embed/assignments/661c4972b10f47a72e265bfd/watch',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://edpuzzle.com/embed/media/6723ebb61b7162c9aaaf3a9d',
    'https://edpuzzle.com/media/6723ebb61b7162c9aaaf3a9d',
  ],
  [
    'https://edpuzzle.com/embed/assignments/661c4972b10f47a72e265bfd/watch',
    'https://edpuzzle.com/assignments/661c4972b10f47a72e265bfd/watch',
  ],
]

describe('edpuzzle', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(edpuzzle, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(edpuzzle.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(edpuzzle, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(edpuzzle.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(edpuzzle, [value, key, params], true)
    })
  })
})
