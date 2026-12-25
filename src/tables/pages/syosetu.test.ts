import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { syosetu } from './syosetu.js'

const pageCases: Array<PageCase> = [
  ['https://mypage.syosetu.com/12345/', 'writer', { writerId: '12345' }],
  ['https://mypage.syosetu.com/1/', 'writer', { writerId: '1' }],
  ['https://mypage.syosetu.com/135790/', 'writer', { writerId: '135790' }],
]

const refusedPageValues: Array<string> = [
  'https://mypage.syosetu.com/372556abc/',
  'https://mypage.syosetu.com/',
  'https://example.com/12345/',
  'https://ncode.syosetu.com/n4830bu/',
  'https://example.com/',
]

describe('syosetu', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(syosetu, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(syosetu.readUrl(value)).toBeUndefined()
  })
})
