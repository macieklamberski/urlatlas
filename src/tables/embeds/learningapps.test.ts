import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { learningapps } from './learningapps.js'

const embedCases: Array<EmbedCase> = [
  ['https://learningapps.org/watch?app=12554379', 'exercise', { id: '12554379' }],
  ['https://learningapps.org/watch?app=pg9hvgqr522', 'exercise', { id: 'pg9hvgqr522' }],
  ['https://learningapps.org/watch?app=PWR40FWZN22', 'exercise', { id: 'PWR40FWZN22' }],
  ['https://learningapps.org/watch?v=pnrtbszia17', 'exercise', { id: 'pnrtbszia17' }],
  ['https://learningapps.org/watch?id=pxg4kgd2a23', 'exercise', { id: 'pxg4kgd2a23' }],
  ['https://learningapps.org/show?app=12554379', 'exercise', { id: '12554379' }],
  ['https://learningapps.org/show?id=e1j0yk0c', 'exercise', { id: 'e1j0yk0c' }],
  ['https://learningapps.org/display?v=pg9hvgqr522', 'exercise', { id: 'pg9hvgqr522' }],
  ['https://learningapps.org/view12554379', 'exercise', { id: '12554379' }],
  ['https://learningapps.org/12554379', 'exercise', { id: '12554379' }],
  ['http://LearningApps.org/watch?v=pg9hvgqr522', 'exercise', { id: 'pg9hvgqr522' }],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://www.learningapps.org/watch?app=12554379', 'exercise', { id: '12554379' }],
  ['https://learningapps.org/WATCH?APP=12554379', 'exercise', { id: '12554379' }],
]

const refusedEmbedValues: Array<string> = [
  'https://learningapps.org/watch?app=../appicons',
  'https://learningapps.org/watch?app=abc%26v%3D1',
  'https://learningapps.org/index.php?app=12554379',
  'https://learningapps.org/appicons/1/12554379.png',
  'https://learningapps.org/pg9hvgqr522',
  'https://learningapps.org/12554379/watch',
  'https://evil.test/watch?app=12554379',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://learningapps.org/watch?app=12554379&utm_source=feed',
    'https://learningapps.org/watch?app=12554379',
  ],
  [
    'https://learningapps.org/watch?v=pnrtbszia17',
    'https://learningapps.org/watch?app=pnrtbszia17',
  ],
  [
    'https://LearningApps.org/watch?id=pxg4kgd2a23#?secret=qFkLewnZQq',
    'https://learningapps.org/watch?app=pxg4kgd2a23#?secret=qFkLewnZQq',
  ],
  ['https://learningapps.org/show?id=e1j0yk0c', 'https://learningapps.org/watch?app=e1j0yk0c'],
  [
    'https://learningapps.org/display?v=pg9hvgqr522',
    'https://learningapps.org/watch?app=pg9hvgqr522',
  ],
  ['https://learningapps.org/view12554379', 'https://learningapps.org/watch?app=12554379'],
  ['https://learningapps.org/12554379', 'https://learningapps.org/watch?app=12554379'],
  ['http://LearningApps.org/watch?v=pg9hvgqr522', 'https://learningapps.org/watch?app=pg9hvgqr522'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.learningapps.org/watch?app=12554379',
    'https://learningapps.org/watch?app=12554379',
  ],
  ['https://learningapps.org/Show/?App=12554379', 'https://learningapps.org/watch?app=12554379'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://learningapps.org/12554379', 'https://learningapps.org/12554379'],
  ['https://learningapps.org/watch?app=12554379', 'https://learningapps.org/12554379'],
  ['https://learningapps.org/show?v=12554379', 'https://learningapps.org/12554379'],
]

const pagelessValues: Array<string> = ['https://learningapps.org/watch?app=pg9hvgqr522']

describe('learningapps', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(learningapps, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(learningapps.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(learningapps, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(learningapps.getPageUrl(value)).toBe(expected)
  })

  it.each(pagelessValues)('should build no page for %s', (value) => {
    expect(learningapps.getPageUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(learningapps, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(learningapps, [value, expected], true)
    })
  })
})
