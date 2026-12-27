import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { writeas } from './writeas.js'

const pageCases: Array<PageCase> = [
  ['https://read.write.as/', 'reader', {}],
  ['https://read.write.as/feed/', 'reader', {}],
  ['https://read.write.as/example', 'reader', {}],
  ['https://write.as/alice/tag:writing', 'tag', { username: 'alice', tag: 'writing' }],
  ['https://write.as/alice', 'blog', { username: 'alice' }],
  ['https://write.as/alice/some-post-slug', 'blog', { username: 'alice' }],
  ['https://write.as/alice/tag:reading', 'tag', { username: 'alice', tag: 'reading' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.write.as/user', 'blog', { username: 'user' }],
  ['https://write.as/alice/Tag:reading', 'tag', { username: 'alice', tag: 'reading' }],
]

const refusedPageValues: Array<string> = [
  'https://write.as/',
  'https://write.as/robots.txt',
  'https://example.com/alice',
  'https://write.as',
  'https://example.com',
  'https://example.com/',
]

describe('writeas', () => {
  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://write.as/alice/Tag:reading'
    const page = writeas.readUrl(value)

    expect(page?.key).toBe('tag')
    expect(page?.isLenientMatch).toBe(true)
  })

  it('should return the reader page as the main URL of its feed', () => {
    const value = 'https://read.write.as/feed/'
    const expected = 'https://read.write.as/'

    expect(writeas.getMainUrl(value)).toBe(expected)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(writeas, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(writeas.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(writeas, [value, key, params], true)
    })
  })
})
