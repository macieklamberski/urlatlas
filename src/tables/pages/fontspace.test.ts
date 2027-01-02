import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { fontspace } from './fontspace.js'

const pageCases: Array<PageCase> = [
  ['https://www.fontspace.com/', 'home', {}],
  ['https://www.fontspace.com/baka', 'designer', { designer: 'baka' }],
  ['https://www.fontspace.com/baka/~rss', 'designer', { designer: 'baka' }],
  ['https://www.fontspace.com/chop-font-f559', 'font', { slug: 'chop', fontId: '559' }],
  [
    'https://www.fontspace.com/glyphobet-font-foundry',
    'designer',
    { designer: 'glyphobet-font-foundry' },
  ],
  ['https://www.fontspace.com/new/fonts', 'latest', {}],
  ['https://www.fontspace.com/rss', 'latest', {}],
  ['https://www.fontspace.com/category/cool', 'home', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.fontspace.com/Ray-Larabie/', 'designer', { designer: 'ray-larabie' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.fontspace.com/glyphobet-font-foundry/~rss',
    'https://www.fontspace.com/glyphobet-font-foundry',
  ],
  ['https://www.fontspace.com/Ray-Larabie/~rss', 'https://www.fontspace.com/ray-larabie'],
  ['https://www.fontspace.com/rss', 'https://www.fontspace.com/new/fonts'],
  ['https://www.fontspace.com/category/cool', 'https://www.fontspace.com/'],
]

describe('fontspace', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(fontspace, [value, key, params], false)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(fontspace, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(fontspace.getMainUrl(value)).toBe(expected)
  })
})
