import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { podigee } from './podigee.js'

const pageCases: Array<PageCase> = [
  ['https://alice.podigee.io/', 'podcast', { host: 'alice.podigee.io', scheme: 'https' }],
  [
    'https://alice.podigee.io/2024/01/post',
    'podcast',
    { host: 'alice.podigee.io', scheme: 'https' },
  ],
  ['http://alice.podigee.io/', 'podcast', { host: 'alice.podigee.io', scheme: 'http' }],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.podigee.io/',
  'https://podigee.io/',
  'https://www.podigee.io/',
  'https://a.b.podigee.io/',
  'https://example.com/',
]

describe('podigee', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(podigee, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(podigee.readUrl(value)).toBeUndefined()
  })

  it('should drop the subscriber key from the main URL of a page', () => {
    const value = 'https://alice.podigee.io/?auth=abc123'
    const expected = 'https://alice.podigee.io/'

    expect(podigee.getMainUrl(value)).toBe(expected)
  })

  it('should drop the token of a private show from the main URL of a page', () => {
    const value = 'https://alice.podigee.io/?token=abc123'
    const expected = 'https://alice.podigee.io/'

    expect(podigee.getMainUrl(value)).toBe(expected)
  })
})
