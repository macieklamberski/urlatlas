import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { joomla } from './joomla.js'

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/index.php?option=com_content&view=category&id=8&Itemid=3',
    'view',
    {
      scheme: 'https',
      host: 'example.com',
      page: 'index.php',
      option: 'com_content',
      view: 'category',
      id: '8',
      Itemid: '3',
    },
  ],
  [
    'https://example.com/index.php?option=com_content&view=category&limitstart=10',
    'view',
    {
      scheme: 'https',
      host: 'example.com',
      page: 'index.php',
      option: 'com_content',
      view: 'category',
    },
  ],
  [
    'https://example.com/site/?option=com_content&view=article&id=8',
    'view',
    {
      scheme: 'https',
      host: 'example.com',
      base: ['site'],
      option: 'com_content',
      view: 'article',
      id: '8',
    },
  ],
  [
    'https://example.com/index.php?view=category&id=8',
    'view',
    { scheme: 'https', host: 'example.com', page: 'index.php' },
  ],
  [
    'http://example.org/blog/announcements.html',
    'view',
    { scheme: 'http', host: 'example.org', base: ['blog'], page: 'announcements.html' },
  ],
  ['https://example.com/news/', 'view', { scheme: 'https', host: 'example.com', base: ['news'] }],
  ['https://example.com/', 'view', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/index.php?option=com_content&view=category&id=8%3Anews',
    'view',
    {
      scheme: 'https',
      host: 'example.com',
      page: 'index.php',
      option: 'com_content',
      view: 'category',
      id: '8:news',
    },
  ],
]

const refusedPageValues: Array<string> = ['https://example.com/news']

describe('joomla', () => {
  it.each(anyHostPageCases)('should read %s on any host as the %s page', (value, key, params) => {
    expectRead(joomla, [value, key, params], false, { isAnyHost: true })
  })

  it.each(refusedPageValues)('should return undefined for %s, which names no platform', (value) => {
    expect(joomla.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.com/index.php?Option=com_content&view=category&id=8&Itemid=3'
    const options = { isAnyHost: true }
    const page = joomla.readUrl(value, options)

    expect(page?.key).toBe('view')
    expect(page?.isLenientMatch).toBe(true)
  })
})
