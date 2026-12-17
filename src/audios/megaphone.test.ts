import { describe, expect, it } from 'bun:test'
import type { AudioCase } from '../platforms/cases.js'
import { expectRead } from '../platforms/cases.js'
import { megaphone } from './megaphone.js'

const audioCases: Array<AudioCase> = [
  [
    'https://traffic.megaphone.fm/APO8518326721.mp3',
    'episode',
    { scheme: 'https', episodeId: 'APO8518326721' },
  ],
]

const refusedAudioValues: Array<string> = [
  'https://traffic.megaphone.fm/APO8518326721',
  'https://player.megaphone.fm/APO8518326721',
]

describe('megaphone', () => {
  it.each(audioCases)('should read %s as the %s audio', (value, key, params) => {
    expectRead(megaphone, [value, key, params], false)
  })

  it.each(refusedAudioValues)('should return undefined for %s', (value) => {
    expect(megaphone.readUrl(value)).toBeUndefined()
  })

  it('should build the mp3 of an episode', () => {
    const values = { episodeId: 'APO8518326721' }
    const expected = 'https://traffic.megaphone.fm/APO8518326721.mp3'

    expect(megaphone.buildUrl('episode', values)).toBe(expected)
  })
})
