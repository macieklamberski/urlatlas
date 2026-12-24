import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, VideoCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { giphy } from './giphy.js'

const videoCases: Array<VideoCase> = [
  [
    'https://media.giphy.com/media/3o7TKMt1VVNkHV2PaE/giphy.mp4',
    'gif',
    { scheme: 'https', id: '3o7TKMt1VVNkHV2PaE' },
  ],
  [
    'https://media2.giphy.com/media/3o7TKMt1VVNkHV2PaE/giphy.mp4',
    'gif',
    { scheme: 'https', media: 'media2', id: '3o7TKMt1VVNkHV2PaE' },
  ],
  [
    'https://i.giphy.com/3o7TKMt1VVNkHV2PaE.mp4',
    'gif',
    { scheme: 'https', id: '3o7TKMt1VVNkHV2PaE' },
  ],
]

const refusedVideoValues: Array<string> = [
  'https://media.giphy.com/media/3o7TKMt1VVNkHV2PaE/giphy.gif',
  'https://giphy.com/embed/3o7TKMt1VVNkHV2PaE',
]

const videoMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://i.giphy.com/3o7TKMt1VVNkHV2PaE.mp4',
    'https://media.giphy.com/media/3o7TKMt1VVNkHV2PaE/giphy.mp4',
  ],
]

describe('giphy', () => {
  it.each(videoCases)('should read %s as the %s video', (value, key, params) => {
    expectRead(giphy, [value, key, params], false)
  })

  it.each(refusedVideoValues)('should return undefined for %s', (value) => {
    expect(giphy.readUrl(value)).toBeUndefined()
  })

  it.each(videoMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(giphy, [value, expected], false)
  })

  it('should build the mp4 of a GIF', () => {
    const values = { id: '3o7TKMt1VVNkHV2PaE' }
    const expected = 'https://media.giphy.com/media/3o7TKMt1VVNkHV2PaE/giphy.mp4'

    expect(giphy.buildUrl('gif', values)).toBe(expected)
  })
})
