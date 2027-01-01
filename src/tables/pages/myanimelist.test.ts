import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { myanimelist } from './myanimelist.js'

const pageCases: Array<PageCase> = [
  ['https://myanimelist.net/profile/Bob', 'profile', { username: 'Bob' }],
  ['https://myanimelist.net/animelist/Bob', 'user', { username: 'Bob' }],
  ['https://myanimelist.net/mangalist/Bob', 'user', { username: 'Bob' }],
  ['https://myanimelist.net/history/Bob', 'user', { username: 'Bob' }],
  ['https://myanimelist.net/profile/Bob/reviews', 'user', { username: 'Bob' }],
  ['https://myanimelist.net/profile/a%2Bb', 'profile', { username: 'a+b' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://myanimelist.net/profile/Bob/', 'profile', { username: 'Bob' }],
  ['https://www.myanimelist.net/animelist/Bob', 'user', { username: 'Bob' }],
  ['https://myanimelist.net/Profile/Bob', 'profile', { username: 'Bob' }],
]

const refusedPageValues: Array<string> = [
  'https://myanimelist.net/',
  'https://myanimelist.net/news',
  'https://myanimelist.net/featured/12345-some-feature',
  'https://myanimelist.net/anime/1/Cowboy_Bebop',
  'https://example.com/profile/Bob',
  'https://example.com',
]

describe('myanimelist', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(myanimelist, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(myanimelist.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://myanimelist.net/Profile/Bob'
    const page = myanimelist.readUrl(value)

    expect(page?.key).toBe('profile')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(myanimelist, [value, key, params], true)
    })
  })
})
