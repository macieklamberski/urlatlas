import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { nuget } from './nuget.js'

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.nuget.org/packages/newtonsoft.json/13.0.3',
    'https://www.nuget.org/packages/newtonsoft.json',
  ],
]

const pageCases: Array<PageCase> = [
  [
    'https://www.nuget.org/packages/newtonsoft.json',
    'package',
    { packageId: 'newtonsoft.json', scheme: 'https' },
  ],
  [
    'https://www.nuget.org/packages/newtonsoft.json/13.0.3',
    'package',
    { packageId: 'newtonsoft.json', scheme: 'https' },
  ],
  [
    'https://www.nuget.org/packages/newtonsoft.json/atom.xml',
    'package',
    { packageId: 'newtonsoft.json', scheme: 'https' },
  ],
  ['https://www.nuget.org/', 'home', { scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://www.nuget.org/packages/Newtonsoft.Json',
    'package',
    { packageId: 'newtonsoft.json', scheme: 'https' },
  ],
  [
    'https://nuget.org/packages/newtonsoft.json',
    'package',
    { packageId: 'newtonsoft.json', scheme: 'https' },
  ],
  [
    'https://www.nuget.org/Packages/newtonsoft.json',
    'package',
    { packageId: 'newtonsoft.json', scheme: 'https' },
  ],
]

describe('nuget', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(nuget, [value, key, params], false)
  })

  it('should return undefined for the package search', () => {
    const value = 'https://www.nuget.org/packages?q=json'

    expect(nuget.readUrl(value)).toBeUndefined()
  })

  it('should return undefined for a package id with a space', () => {
    const value = 'https://www.nuget.org/packages/newtonsoft%20json'

    expect(nuget.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(nuget, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(nuget.getMainUrl(value)).toBe(expected)
  })
})
