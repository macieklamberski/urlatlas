import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { reformal } from './reformal.js'

const pageCases: Array<PageCase> = [
  ['https://example.reformal.ru/', 'project', { host: 'example.reformal.ru', scheme: 'https' }],
  [
    'https://example.idea.informer.com/',
    'project',
    { host: 'example.idea.informer.com', scheme: 'https' },
  ],
  [
    'https://example.reformal.ru/proj/?ia=123456',
    'project',
    { host: 'example.reformal.ru', scheme: 'https' },
  ],
  ['http://example.reformal.ru/', 'project', { host: 'example.reformal.ru', scheme: 'http' }],
  [
    'https://example.idea.informer.com/proj/rss',
    'project',
    { host: 'example.idea.informer.com', scheme: 'https' },
  ],
  [
    'http://example.reformal.ru/proj/rss?ia=12345',
    'project',
    { host: 'example.reformal.ru', scheme: 'http' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://reformal.ru/',
  'https://idea.informer.com/',
  'https://www.idea.informer.com/',
  'https://ideas.example.reformal.ru/',
  'https://example.com/',
  'https://www.reformal.ru/',
]

describe('reformal', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(reformal, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(reformal.readUrl(value)).toBeUndefined()
  })
})
