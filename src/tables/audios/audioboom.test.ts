import { describe, expect, it } from 'bun:test'
import type { AudioCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { audioboom } from './audioboom.js'

const audioCases: Array<AudioCase> = [
  ['https://audioboom.com/posts/8992309.mp3', 'post', { scheme: 'https', postId: '8992309' }],
  [
    'https://audioboom.com/boos/4557080-2016-nfc-east-preview.mp3',
    'post',
    { scheme: 'https', host: 'audioboom.com', postId: '4557080', slug: '2016-nfc-east-preview' },
  ],
]

const refusedAudioValues: Array<string> = [
  'https://audioboom.com/posts/8992309',
  'https://embeds.audioboom.com/posts/8992309.mp3',
  'https://audioboom.com/posts/latest.mp3',
]

const audioMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://audioboom.com/posts/8992309.mp3?modified=1797204680&sid=2399216&source=rss',
    'https://audioboom.com/posts/8992309.mp3',
  ],
  [
    'https://audioboom.com/posts/8992309-little-fish-naughty-jimmy.mp3',
    'https://audioboom.com/posts/8992309.mp3',
  ],
]

describe('audioboom', () => {
  it.each(audioCases)('should read %s as the %s audio', (value, key, params) => {
    expectRead(audioboom, [value, key, params], false)
  })

  it.each(refusedAudioValues)('should return undefined for %s', (value) => {
    expect(audioboom.readUrl(value)).toBeUndefined()
  })

  it.each(audioMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(audioboom, [value, expected], false)
  })

  it('should build the mp3 of a post', () => {
    const values = { postId: '8992309' }
    const expected = 'https://audioboom.com/posts/8992309.mp3'

    expect(audioboom.buildUrl('post', values)).toBe(expected)
  })
})
