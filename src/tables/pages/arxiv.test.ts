import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { arxiv } from './arxiv.js'

const pageCases: Array<PageCase> = [
  ['https://arxiv.org/list/cs.CL/recent', 'category', { category: 'cs.CL' }],
  ['https://arxiv.org/list/cs.CL/new', 'category', { category: 'cs.CL' }],
  ['https://export.arxiv.org/list/cs.CL/recent', 'category', { category: 'cs.CL' }],
  ['https://arxiv.org/archive/cs', 'category', { category: 'cs' }],
  ['https://arxiv.org/catchup/cs.CL/2026-12-30', 'category', { category: 'cs.CL' }],
  ['https://rss.arxiv.org/rss/cs.CL', 'category', { category: 'cs.CL' }],
  ['https://rss.arxiv.org/atom/cs.CL', 'category', { category: 'cs.CL' }],
  ['https://export.arxiv.org/rss/cs.CL', 'category', { category: 'cs.CL' }],
  ['https://arxiv.org/rss/cs.CL', 'category', { category: 'cs.CL' }],
  ['https://arxiv.org/a/cruz_a_1', 'author', { authorId: 'cruz_a_1' }],
  ['https://arxiv.org/a/0000-0002-1825-0097', 'author', { authorId: '0000-0002-1825-0097' }],
  ['https://arxiv.org/a/cruz_a_1.html', 'author', { authorId: 'cruz_a_1' }],
  ['https://arxiv.org/a/cruz_a_1.atom', 'author', { authorId: 'cruz_a_1' }],
  ['https://arxiv.org/a/cruz_a_1.atom2', 'author', { authorId: 'cruz_a_1' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.arxiv.org/list/cs.CL/recent', 'category', { category: 'cs.CL' }],
  ['https://arxiv.org/a/cruz_a_1/', 'author', { authorId: 'cruz_a_1' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://arxiv.org/list/cs.CL/new', 'https://arxiv.org/list/cs.CL/recent'],
  ['https://rss.arxiv.org/rss/cs.CL', 'https://arxiv.org/list/cs.CL/recent'],
  ['https://arxiv.org/a/cruz_a_1.atom', 'https://arxiv.org/a/cruz_a_1'],
]

const refusedPageValues: Array<string> = [
  'https://arxiv.org/',
  'https://arxiv.org/abs/2401.00001',
  'https://arxiv.org/a/cruz_a_1.json',
  'https://rss.arxiv.org/rss/cs.AI+q-bio.NC',
  'https://arxiv.org/list/cs.AI+q-bio.NC/recent',
  'https://example.com/list/cs.CL/recent',
]

describe('arxiv', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(arxiv, [value, key, params], false)
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(arxiv.getMainUrl(value)).toBe(expected)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(arxiv.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(arxiv, [value, key, params], true)
    })
  })
})
