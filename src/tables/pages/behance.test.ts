import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { behance } from './behance.js'

const pageCases: Array<PageCase> = [
  ['https://www.behance.net/johndoe', 'profile', { username: 'johndoe' }],
  ['https://www.behance.net/johndoe/unknown', 'profile', { username: 'johndoe' }],
  ['https://www.behance.net/JohnDoe', 'profile', { username: 'JohnDoe' }],
  ['https://www.behance.net/search/projects?search=logo', 'home', { section: 'projects' }],
  ['https://www.behance.net/search/projects/logo', 'home', {}],
  ['https://www.behance.net/gallery/123456/Brand-Identity', 'home', {}],
  ['https://www.behance.net/embed/project/123456', 'home', {}],
  ['https://www.behance.net/feeds/jobs', 'home', {}],
  ['https://www.behance.net/', 'home', {}],
  ['https://www.behance.net/feeds', 'profile', { username: 'feeds' }],
  ['https://www.behance.net/galleries', 'home', {}],
  ['https://www.behance.net/galleries/graphic-design', 'home', {}],
  ['https://www.behance.net/feeds/projects', 'home', {}],
  ['https://www.behance.net/feeds/user?username=johndoe', 'profile', { username: 'johndoe' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.behance.net/johndoe/', 'profile', { username: 'johndoe' }],
  ['https://behance.net/johndoe', 'profile', { username: 'johndoe' }],
  ['https://www.behance.net/Galleries/', 'home', {}],
  ['https://www.behance.net/galleries/', 'home', {}],
]

const refusedPageValues: Array<string> = [
  'https://example.com/johndoe',
  'https://example.com/behance',
]

describe('behance', () => {
  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://www.behance.net/Galleries'
    const expected = 'home'
    const page = behance.readUrl(value)

    expect(page?.key).toBe(expected)
    expect(page?.isLenientMatch).toBe(true)
  })

  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(behance, [value, key, params], false)
  })

  it('should write a page under a profile as the profile', () => {
    const value = 'https://www.behance.net/johndoe/unknown'
    const expected = 'https://www.behance.net/johndoe'

    expect(behance.getMainUrl(value)).toBe(expected)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(behance.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(behance, [value, key, params], true)
    })
  })
})
