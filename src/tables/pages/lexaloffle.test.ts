import { describe, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { lexaloffle } from './lexaloffle.js'

const pageCases: Array<PageCase> = [
  ['https://www.lexaloffle.com/bbs/?uid=1', 'user', { userId: '1', scheme: 'https' }],
  ['https://www.lexaloffle.com/bbs/?tid=3391', 'home', { scheme: 'https' }],
  ['https://www.lexaloffle.com/', 'home', { scheme: 'https' }],
  ['https://www.lexaloffle.com/bbs/feed.php?uid=1', 'user', { userId: '1', scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.lexaloffle.com/bbs?uid=1', 'user', { userId: '1', scheme: 'https' }],
  ['https://lexaloffle.com/bbs/?uid=1', 'user', { userId: '1', scheme: 'https' }],
  ['https://www.lexaloffle.com/BBS/?uid=1', 'user', { userId: '1', scheme: 'https' }],
]

describe('lexaloffle', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(lexaloffle, [value, key, params], false)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(lexaloffle, [value, key, params], true)
    })
  })
})
