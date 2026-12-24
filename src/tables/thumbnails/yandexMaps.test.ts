import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { yandexMaps } from './yandexMaps.js'

const thumbnailCases: Array<ThumbnailCase> = [
  [
    'https://api-maps.yandex.ru/services/constructor/1.0/static/?um=constructor:e4b22aa7bfb87876b4821a8ea1ec86773f720ba6a4818bb58e0e073c50bc9dde&width=650&height=400',
    'map',
    { scheme: 'https', id: 'e4b22aa7bfb87876b4821a8ea1ec86773f720ba6a4818bb58e0e073c50bc9dde' },
  ],
]

const refusedThumbnailValues: Array<string> = [
  'https://api-maps.yandex.ru/services/constructor/1.0/static/?um=constructor:e4b22aa7bfb87876b4821a8ea1ec86773f720ba6a4818bb58e0e073c50bc9dde',
]

describe('yandexMaps', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(yandexMaps, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(yandexMaps.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a map', () => {
    const values = { id: 'e4b22aa7bfb87876b4821a8ea1ec86773f720ba6a4818bb58e0e073c50bc9dde' }
    const expected =
      'https://api-maps.yandex.ru/services/constructor/1.0/static/?um=constructor:e4b22aa7bfb87876b4821a8ea1ec86773f720ba6a4818bb58e0e073c50bc9dde&width=650&height=400'

    expect(yandexMaps.buildUrl('map', values)).toBe(expected)
  })
})
