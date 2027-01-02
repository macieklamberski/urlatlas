import { describe, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { radiotalk } from './radiotalk.js'

const pageCases: Array<PageCase> = [
  ['https://radiotalk.jp/program/77328', 'program', { programId: '77328', scheme: 'https' }],
  ['https://radiotalk.jp/program/popular', 'home', { scheme: 'https' }],
  ['https://radiotalk.jp/', 'home', { scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.radiotalk.jp/program/77328', 'program', { programId: '77328', scheme: 'https' }],
  ['https://radiotalk.jp/Program/77328', 'program', { programId: '77328', scheme: 'https' }],
]

describe('radiotalk', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(radiotalk, [value, key, params], false)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(radiotalk, [value, key, params], true)
    })
  })
})
