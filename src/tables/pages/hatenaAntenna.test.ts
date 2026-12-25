import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { hatenaAntenna } from './hatenaAntenna.js'

const pageCases: Array<PageCase> = [
  ['https://a.hatena.ne.jp/alice/', 'antenna', { username: 'alice' }],
  ['https://a.hatena.ne.jp/Alice-Smith/', 'antenna', { username: 'Alice-Smith' }],
  ['https://a.hatena.ne.jp/alice/simple', 'antenna', { username: 'alice' }],
  ['https://a.hatena.ne.jp/alice/?of=20', 'antenna', { username: 'alice' }],
  ['http://a.hatena.ne.jp/alice/rss', 'antenna', { username: 'alice' }],
  ['https://a.hatena.ne.jp/alice/?gid=', 'antenna', { username: 'alice' }],
  ['https://a.hatena.ne.jp/alice/?gid=390986', 'group', { username: 'alice', groupId: '390986' }],
  ['https://a.hatena.ne.jp/alice/?gid=null', 'group', { username: 'alice', groupId: 'null' }],
  [
    'https://a.hatena.ne.jp/alice/simple?gid=390986',
    'group',
    { username: 'alice', groupId: '390986' },
  ],
  ['http://a.hatena.ne.jp/alice/rss?gid=390986', 'group', { username: 'alice', groupId: '390986' }],
  ['https://a.hatena.ne.jp/alice/?gid=441421', 'group', { username: 'alice', groupId: '441421' }],
  ['https://a.hatena.ne.jp/alice/?gid=441420', 'group', { username: 'alice', groupId: '441420' }],
  [
    'https://a.hatena.ne.jp/alice/?gid=99999999',
    'group',
    { username: 'alice', groupId: '99999999' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://a.hatena.ne.jp/',
  'https://a.hatena.ne.jp/robots.txt',
  'https://b.hatena.ne.jp/alice/',
  'https://example.com/alice/',
]

describe('hatenaAntenna', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(hatenaAntenna, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(hatenaAntenna.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word', () => {
    const value = 'https://a.hatena.ne.jp/alice/?Gid=390986'
    const page = hatenaAntenna.readUrl(value)

    expect(page?.key).toBe('group')
    expect(page?.values).toEqual({ username: 'alice', groupId: '390986', scheme: 'https' })
  })
})
