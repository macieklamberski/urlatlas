import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, VideoCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { flickr } from './flickr.js'

const videoCases: Array<VideoCase> = [
  [
    'https://www.flickr.com/photos/54847721@N00/4364741366/play/360p/c510f33749/',
    'photo',
    { scheme: 'https', userId: '54847721@N00', photoId: '4364741366', secret: 'c510f33749' },
  ],
  [
    'https://www.flickr.com/photos/stevenwatsonbuehler/55697417712/play/720p/bea450da69/',
    'photo',
    {
      scheme: 'https',
      userId: 'stevenwatsonbuehler',
      photoId: '55697417712',
      quality: '720p',
      secret: 'bea450da69',
    },
  ],
  [
    'https://www.flickr.com/photos/54847721@N00/4364741366/play/iphone_wifi/c510f33749/',
    'photo',
    {
      scheme: 'https',
      host: 'www.flickr.com',
      userId: '54847721@N00',
      photoId: '4364741366',
      secret: 'c510f33749',
    },
  ],
]

const refusedVideoValues: Array<string> = [
  'https://www.flickr.com/photos/54847721@N00/4364741366/player/',
  'https://www.flickr.com/photos/54847721@N00/4364741366/play/360p/',
  'https://evil.test/photos/54847721@N00/4364741366/play/360p/c510f33749/',
]

const videoMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.flickr.com/photos/54847721@N00/4364741366/play/iphone_wifi/c510f33749/',
    'https://www.flickr.com/photos/54847721@N00/4364741366/play/360p/c510f33749/',
  ],
  [
    'https://flickr.com/photos/stevenwatsonbuehler/55697417712/play/720p/bea450da69/',
    'https://www.flickr.com/photos/stevenwatsonbuehler/55697417712/play/720p/bea450da69/',
  ],
]

describe('flickr', () => {
  it.each(videoCases)('should read %s as the %s video', (value, key, params) => {
    expectRead(flickr, [value, key, params], false)
  })

  it.each(refusedVideoValues)('should return undefined for %s', (value) => {
    expect(flickr.readUrl(value)).toBeUndefined()
  })

  it.each(videoMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(flickr, [value, expected], false)
  })

  it('should build the 360p file of a video', () => {
    const values = {
      userId: '54847721@N00',
      photoId: '4364741366',
      secret: 'c510f33749',
    }
    const expected = 'https://www.flickr.com/photos/54847721@N00/4364741366/play/360p/c510f33749/'

    expect(flickr.buildUrl('photo', values)).toBe(expected)
  })
})
