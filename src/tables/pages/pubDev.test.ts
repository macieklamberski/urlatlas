import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { pubDev } from './pubDev.js'

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://pub.dartlang.org/packages/http/versions', 'https://pub.dev/packages/http'],
  ['https://pub.dev/packages', 'https://pub.dev/'],
]

const pageCases: Array<PageCase> = [
  ['https://pub.dev/packages/http', 'package', { package: 'http', scheme: 'https' }],
  [
    'https://pub.dev/packages/http/versions',
    'package',
    { host: 'pub.dev', package: 'http', scheme: 'https' },
  ],
  [
    'https://pub.dartlang.org/packages/http',
    'package',
    { host: 'pub.dartlang.org', package: 'http', scheme: 'https' },
  ],
  [
    'https://pub.dev/documentation/http/latest/',
    'package',
    { host: 'pub.dev', package: 'http', scheme: 'https' },
  ],
  [
    'https://pub.dev/api/packages/http/feed.atom',
    'package',
    { host: 'pub.dev', package: 'http', scheme: 'https' },
  ],
  ['https://pub.dev/', 'home', { scheme: 'https' }],
  ['https://pub.dartlang.org/', 'home', { host: 'pub.dartlang.org', scheme: 'https' }],
  ['https://pub.dev/packages', 'home', { host: 'pub.dev', scheme: 'https' }],
  ['https://pub.dev/feed.atom', 'home', { host: 'pub.dev', scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://pub.dev/packages/http/', 'package', { package: 'http', scheme: 'https' }],
  ['https://pub.dev/Packages/http', 'package', { package: 'http', scheme: 'https' }],
]

describe('pub-dev', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(pubDev, [value, key, params], false)
  })

  it('should return undefined for the page of a publisher', () => {
    const value = 'https://pub.dev/publishers/dart.dev'

    expect(pubDev.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(pubDev, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(pubDev.getMainUrl(value)).toBe(expected)
  })
})
