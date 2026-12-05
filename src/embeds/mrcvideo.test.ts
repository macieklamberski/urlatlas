import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { mrcvideo } from './mrcvideo.js'

const playerCases: Array<PlayerCase> = [
  ['https://mrcvideo.org/embed/101728', 'video', { id: '101728' }],
  ['https://mrctv.org/embed/101728', 'video', { scheme: 'https', id: '101728' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['http://www.mrctv.org/embed/109422', 'video', { scheme: 'http', id: '109422' }],
  ['https://www.mrctv.org/EMBED/101728', 'video', { scheme: 'https', id: '101728' }],
  ['https://mrcvideo.org/embed/101728/', 'video', { id: '101728' }],
]

const refusedPlayerValues: Array<string> = [
  'https://mrcvideo.org/videos/chris-matthews-shameless-nasty-newt-gingrich',
  'https://mrcvideo.org/embed/',
  'https://mrcvideo.org/x/embed/101728',
  'https://mrcvideo.org/embed/101728/extra',
  'https://cdn.mrcvideo.org/embed/101728',
  'http://www.mrctv.org/jwplayer/player.swf',
  'https://evil.test/embed/101728',
  'https://mrcvideo.org.evil.test/embed/101728',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://mrctv.org/embed/101728', 'https://mrcvideo.org/embed/101728'],
  ['https://mrcvideo.org/embed/101728?autoplay=1', 'https://mrcvideo.org/embed/101728'],
  ['https://mrcvideo.org/embed/101728?utm_source=example', 'https://mrcvideo.org/embed/101728'],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['http://www.mrctv.org/embed/109422', 'https://mrcvideo.org/embed/109422'],
  ['https://www.mrctv.org/EMBED/101728', 'https://mrcvideo.org/embed/101728'],
  ['https://mrcvideo.org/embed/101728/', 'https://mrcvideo.org/embed/101728'],
]

describe('mrcvideo', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(mrcvideo, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(mrcvideo.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(mrcvideo, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(mrcvideo, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(mrcvideo, [value, expected], true)
    })
  })
})
