import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { padlet } from './padlet.js'

const embedCases: Array<EmbedCase> = [
  ['https://padlet.com/embed/228qqr1n7d19', 'board', { boardId: '228qqr1n7d19' }],
  [
    'https://padlet.com/embed/a61rwkel0vfblmszlongerthanbeforeandthensome',
    'board',
    { boardId: 'a61rwkel0vfblmszlongerthanbeforeandthensome' },
  ],
  [
    'https://padlet.com/padlets/5r949isxqdhfcca7/embeds/preview_embed',
    'board',
    { boardId: '5r949isxqdhfcca7' },
  ],
  [
    'https://padlet.com/gwusa/for-our-parks-for-our-future-9gm8z3x03iuwt1zp',
    'board',
    { user: 'gwusa', slug: 'for-our-parks-for-our-future', boardId: '9gm8z3x03iuwt1zp' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://padlet.com/embed/photo.jpg',
  'https://padlet.com/embed/a61rwkel0vfblmsz/slideshow',
  'https://padlet.com/x/embed/228qqr1n7d19',
  'https://padlet.com/padlets/5r949isxqdhfcca7/embeds/preview_embed/extra',
  'https://padlet.com/gwusa/for-our-parks-for-our-future-9gm8z3x03iuwt1zp/extra',
  'https://padlet.com/gwusa/parks',
  'https://evil.test/embed/228qqr1n7d19',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://padlet.com/embed/228qqr1n7d19', 'https://padlet.com/embed/228qqr1n7d19'],
  [
    'https://padlet.com/padlets/5r949isxqdhfcca7/embeds/preview_embed',
    'https://padlet.com/embed/5r949isxqdhfcca7',
  ],
  [
    'https://padlet.com/gwusa/for-our-parks-for-our-future-9gm8z3x03iuwt1zp',
    'https://padlet.com/embed/9gm8z3x03iuwt1zp',
  ],
  [
    'http://padlet.com/embed/1xv3ivvmg3zf?autoplay=1#?secret=a1b2c3',
    'https://padlet.com/embed/1xv3ivvmg3zf',
  ],
]

describe('padlet', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(padlet, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(padlet.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(padlet, [value, expected], false)
  })
})
