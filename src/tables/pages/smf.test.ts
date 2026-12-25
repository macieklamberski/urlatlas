import { describe, expect, it } from 'bun:test'
import type { UrlMatch, UrlRow } from 'urlmason'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { smf } from './smf.js'

const rootPageCases: Array<PageCase> = [
  [
    'https://example.com/forum/index.php?board=11.0',
    'board',
    { board: '11', start: '0', scheme: 'https', host: 'example.com', base: ['forum', 'index.php'] },
  ],
  [
    'https://example.com/forum/index.php?PHPSESSID=abc123&board=11.0',
    'board',
    { board: '11', start: '0', scheme: 'https', host: 'example.com', base: ['forum', 'index.php'] },
  ],
  [
    'https://example.com/forum/index.php?action=forum;board=11.0',
    'board',
    { board: '11', start: '0', scheme: 'https', host: 'example.com', base: ['forum', 'index.php'] },
  ],
  [
    'https://example.com/forum/index.php?PHPSESSID=abc123;board=11.20',
    'board',
    {
      board: '11',
      start: '20',
      scheme: 'https',
      host: 'example.com',
      base: ['forum', 'index.php'],
    },
  ],
  [
    'https://example.com/forum/index.php?board=11',
    'board',
    { board: '11', scheme: 'https', host: 'example.com', base: ['forum', 'index.php'] },
  ],
  [
    'https://example.com/forum/index.php?board=11.new',
    'board',
    {
      board: '11',
      start: 'new',
      scheme: 'https',
      host: 'example.com',
      base: ['forum', 'index.php'],
    },
  ],
  [
    'https://example.com/forum/index.php?topic=5.0',
    'script',
    {
      topicId: '5',
      start: '0',
      scheme: 'https',
      host: 'example.com',
      base: ['forum', 'index.php'],
    },
  ],
  [
    'https://example.com/forum/index.php?board=general.0',
    'script',
    { scheme: 'https', host: 'example.com', base: ['forum', 'index.php'] },
  ],
]

const refusedRootPageValues: Array<string> = ['https://example.com/board/index.php?board=11.0']

const anyHostPageCases: Array<PageCase> = [
  [
    'https://example.com/forum/index.php',
    'script',
    { scheme: 'https', host: 'example.com', base: ['forum', 'index.php'] },
  ],
  [
    'https://example.com/forum/index.php?PHPSESSID=abc123',
    'script',
    { scheme: 'https', host: 'example.com', base: ['forum', 'index.php'] },
  ],
  [
    'https://example.com/forum/',
    'script',
    { scheme: 'https', host: 'example.com', base: ['forum'] },
  ],
]

describe('smf', () => {
  const options = { base: '/forum/index.php' }

  it.each(rootPageCases)('should read %s as the %s page under its script', (value, key, params) => {
    const page: UrlMatch<string, UrlRow> | undefined = smf.readUrl(value, options)

    expect(page?.key).toBe(key)
    expect(page?.values).toEqual(params)
  })

  it.each(refusedRootPageValues)('should return undefined for %s', (value) => {
    expect(smf.readUrl(value, options)).toBeUndefined()
  })

  it.each(anyHostPageCases)(
    'should read the script url %s as the %s page',
    (value, key, params) => {
      expectRead(smf, [value, key, params], false, { isAnyHost: true })
    },
  )

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://example.com/forum/index.php?Board=11.0'
    const options = { isAnyHost: true }
    const page = smf.readUrl(value, options)

    expect(page?.key).toBe('board')
    expect(page?.isLenientMatch).toBe(true)
  })
})
