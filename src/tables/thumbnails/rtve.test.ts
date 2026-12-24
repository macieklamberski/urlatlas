import { describe, expect, it } from 'bun:test'
import type { ThumbnailCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { rtve } from './rtve.js'

const thumbnailCases: Array<ThumbnailCase> = [
  ['https://img.rtve.es/v/2474214/', 'video', { scheme: 'https', id: '2474214' }],
  ['https://img.rtve.es/a/17352728/', 'audio', { scheme: 'https', id: '17352728' }],
]

const refusedThumbnailValues: Array<string> = ['https://img.rtve.es/p/58171']

describe('rtve', () => {
  it.each(thumbnailCases)('should read %s as the %s thumbnail', (value, key, params) => {
    expectRead(rtve, [value, key, params], false)
  })

  it.each(refusedThumbnailValues)('should return undefined for %s', (value) => {
    expect(rtve.readUrl(value)).toBeUndefined()
  })

  it('should build the thumbnail of a video', () => {
    const values = { id: '2474214' }
    const expected = 'https://img.rtve.es/v/2474214/'

    expect(rtve.buildUrl('video', values)).toBe(expected)
  })

  it('should build the thumbnail of an audio', () => {
    const values = { id: '17352728' }
    const expected = 'https://img.rtve.es/a/17352728/'

    expect(rtve.buildUrl('audio', values)).toBe(expected)
  })
})
