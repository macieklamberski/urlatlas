import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { dasauge } from './dasauge.js'

const pageCases: Array<PageCase> = [
  ['https://dasauge.de/', 'home', { host: 'dasauge.de', scheme: 'https' }],
  ['https://dasauge.co.uk/jobs/', 'home', { host: 'dasauge.co.uk', scheme: 'https' }],
  ['http://dasauge.de', 'home', { host: 'dasauge.de', scheme: 'http' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.dasauge.de/-alice/', 'home', { host: 'dasauge.de', scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://shop.dasauge.de/-alice/',
  'https://example.com/-alice/',
]

describe('dasauge', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(dasauge, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(dasauge.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(dasauge, [value, key, params], true)
    })
  })
})
