import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, VideoCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { imgur } from './imgur.js'

const videoCases: Array<VideoCase> = [
  ['https://i.imgur.com/iUq9luK.mp4', 'image', { scheme: 'https', id: 'iUq9luK' }],
  ['https://i.imgur.com/iUq9luK.gifv', 'image', { scheme: 'https', id: 'iUq9luK' }],
]

const refusedVideoValues: Array<string> = [
  'https://i.imgur.com/iUq9luK.gif',
  'https://imgur.com/iUq9luK',
]

const videoMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://i.imgur.com/iUq9luK.gifv', 'https://i.imgur.com/iUq9luK.mp4'],
]

describe('imgur', () => {
  it.each(videoCases)('should read %s as the %s video', (value, key, params) => {
    expectRead(imgur, [value, key, params], false)
  })

  it.each(refusedVideoValues)('should return undefined for %s', (value) => {
    expect(imgur.readUrl(value)).toBeUndefined()
  })

  it.each(videoMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(imgur, [value, expected], false)
  })

  it('should build the mp4 of an image', () => {
    const values = { id: 'iUq9luK' }
    const expected = 'https://i.imgur.com/iUq9luK.mp4'

    expect(imgur.buildUrl('image', values)).toBe(expected)
  })
})
