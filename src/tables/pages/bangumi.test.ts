import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { bangumi } from './bangumi.js'

const pageCases: Array<PageCase> = [
  ['https://bgm.tv/user/sai', 'user', { host: 'bgm.tv', username: 'sai', scheme: 'https' }],
  ['https://www.bgm.tv/user/sai', 'user', { host: 'www.bgm.tv', username: 'sai', scheme: 'https' }],
  [
    'https://bangumi.tv/user/animeing',
    'user',
    { host: 'bangumi.tv', username: 'animeing', scheme: 'https' },
  ],
  [
    'https://bgm.tv/user/sai/timeline',
    'user',
    { host: 'bgm.tv', username: 'sai', scheme: 'https' },
  ],
  ['https://bgm.tv/user/Sai', 'user', { host: 'bgm.tv', username: 'Sai', scheme: 'https' }],
  ['https://bgm.tv/subject/253', 'home', { host: 'bgm.tv', scheme: 'https' }],
  ['https://bgm.tv/user/', 'home', { host: 'bgm.tv', scheme: 'https' }],
  ['https://chii.in/user/sai', 'user', { host: 'chii.in', username: 'sai', scheme: 'https' }],
  ['https://bangumi.tv/', 'home', { host: 'bangumi.tv', scheme: 'https' }],
  [
    'https://bgm.tv/feed/user/sai/interests',
    'user',
    { username: 'sai', scheme: 'https', host: 'bgm.tv' },
  ],
  [
    'https://bangumi.tv/feed/user/sai/timeline',
    'user',
    { username: 'sai', scheme: 'https', host: 'bangumi.tv' },
  ],
  ['https://bgm.tv/feed/blog/all', 'home', { scheme: 'https', host: 'bgm.tv' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://bgm.tv/User/sai', 'user', { host: 'bgm.tv', username: 'sai', scheme: 'https' }],
]

const refusedPageValues: Array<string> = ['https://example.com/user/sai', 'https://example.com/']

describe('bangumi', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(bangumi, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(bangumi.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://bgm.tv/User/sai'
    const page = bangumi.readUrl(value)

    expect(page?.key).toBe('user')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(bangumi, [value, key, params], true)
    })
  })
})
