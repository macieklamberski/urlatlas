import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { habr } from './habr.js'

const pageCases: Array<PageCase> = [
  ['https://habr.com/ru/hubs/javascript/', 'hub', { language: 'ru', hub: 'javascript' }],
  ['https://habr.com/ru/hub/python/', 'hub', { language: 'ru', hub: 'python' }],
  ['https://habr.com/hubs/python/', 'hub', { hub: 'python' }],
  ['https://habr.com/en/users/alice/posts/', 'user', { language: 'en', username: 'alice' }],
  ['https://habr.com/users/alice/', 'user', { username: 'alice' }],
  ['https://habr.com/ru/articles/123456/', 'article', { language: 'ru', post: '123456' }],
  ['https://habr.com/news/123456/', 'article', { post: '123456' }],
  [
    'https://habr.com/ru/companies/example/articles/123456/',
    'article',
    { language: 'ru', company: 'example', post: '123456' },
  ],
  [
    'https://habr.com/company/example/blog/123456/',
    'article',
    { company: 'example', post: '123456' },
  ],
  [
    'https://habr.com/ru/companies/example/articles/',
    'company',
    { language: 'ru', company: 'example' },
  ],
  [
    'https://habr.com/ru/company/example/blog/draft/',
    'company',
    { language: 'ru', company: 'example' },
  ],
  ['https://habr.com/ru/companies/hub/articles/', 'company', { language: 'ru', company: 'hub' }],
  ['https://habr.com/ru/flows/example/articles/', 'flow', { language: 'ru', flow: 'example' }],
  ['https://habr.com/en/articles/', 'home', { language: 'en' }],
  ['https://habr.com/de/hubs/javascript/', 'hub', { language: 'de', hub: 'javascript' }],
  ['https://habr.com/xx/hubs/javascript/', 'home', {}],
  ['https://habr.com/', 'home', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://habr.com/ru/Hubs/javascript/', 'hub', { language: 'ru', hub: 'javascript' }],
  ['https://www.habr.com/ru/users/alice/', 'user', { language: 'ru', username: 'alice' }],
]

const refusedPageValues: Array<string> = ['https://example.com/ru/users/alice/']

describe('habr', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(habr, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(habr.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word', () => {
    const value = 'https://habr.com/ru/Hubs/javascript/'
    const page = habr.readUrl(value)

    expect(page?.key).toBe('hub')
    expect(page?.isLenientMatch).toBe(true)
    expect(page?.values).toEqual({ language: 'ru', hub: 'javascript', scheme: 'https' })
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(habr, [value, key, params], true)
    })
  })
})
