import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { sportadmin } from './sportadmin.js'

const pageCases: Array<PageCase> = [
  [
    'https://exampleclub.web.sportadmin.se/?SID=1002&platform=WEB',
    'layout',
    { host: 'exampleclub.web.sportadmin.se', sectionId: '1002', layout: 'WEB', scheme: 'https' },
  ],
  [
    'https://exampleclub.web.sportadmin.se/?SID=1002&platform=app',
    'layout',
    { host: 'exampleclub.web.sportadmin.se', sectionId: '1002', layout: 'app', scheme: 'https' },
  ],
  [
    'https://exampleclub.web.sportadmin.se/?SID=1002',
    'section',
    { host: 'exampleclub.web.sportadmin.se', sectionId: '1002', scheme: 'https' },
  ],
  [
    'https://exampleclub.web.sportadmin.se/?SID=1002abc',
    'home',
    { host: 'exampleclub.web.sportadmin.se', scheme: 'https' },
  ],
  [
    'https://exampleclub.web.sportadmin.se/',
    'home',
    { host: 'exampleclub.web.sportadmin.se', scheme: 'https' },
  ],
  [
    'http://exampleclub.web.sportadmin.se',
    'home',
    { host: 'exampleclub.web.sportadmin.se', scheme: 'http' },
  ],
  [
    'https://exampleclub.web.sportadmin.se/start/?ID=2001',
    'club',
    { host: 'exampleclub.web.sportadmin.se', scheme: 'https' },
  ],
  [
    'https://exampleclub.web.sportadmin.se/?SID=abc1002',
    'home',
    { host: 'exampleclub.web.sportadmin.se', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://exampleclub.web.sportadmin.se/start/?sid=1002',
    'section',
    { host: 'exampleclub.web.sportadmin.se', sectionId: '1002', scheme: 'https' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://www.exampleclub.web.sportadmin.se/start/?ID=2001',
  'https://web.sportadmin.se/',
  'https://www.web.sportadmin.se/',
  'https://example.com/?SID=1002',
]

describe('sportadmin', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(sportadmin, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(sportadmin.readUrl(value)).toBeUndefined()
  })

  it('should read a capitalized route word as a lenient match', () => {
    const value = 'https://exampleclub.web.sportadmin.se/?SID=1002&Platform=WEB'
    const page = sportadmin.readUrl(value)

    expect(page?.key).toBe('layout')
    expect(page?.isLenientMatch).toBe(true)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(sportadmin, [value, key, params], true)
    })
  })
})
