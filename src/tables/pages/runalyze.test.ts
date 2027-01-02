import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { runalyze } from './runalyze.js'

const pageCases: Array<PageCase> = [
  ['https://runalyze.com/', 'home', {}],
  ['https://runalyze.com/athlete/albatros', 'athlete', { user: 'albatros' }],
  ['https://runalyze.com/athlete/albatros/feed', 'athlete', { user: 'albatros' }],
  ['https://runalyze.com/athlete/activity/164592117/climb-score', 'home', {}],
]

const edgePageCases: Array<PageCase> = [
  ['https://runalyze.com/athlete/Albatros/', 'athlete', { user: 'albatros' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://runalyze.com/athlete/Albatros/feed', 'https://runalyze.com/athlete/albatros'],
  ['https://runalyze.com/tool/vo2max', 'https://runalyze.com/'],
]

describe('runalyze', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(runalyze, [value, key, params], false)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(runalyze, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(runalyze.getMainUrl(value)).toBe(expected)
  })
})
