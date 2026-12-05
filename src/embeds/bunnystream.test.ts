import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { bunnystream } from './bunnystream.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://player.mediadelivery.net/embed/490164/808903b8-30ff-49df-b389-1f2baeef0ea7',
    'video',
    { libraryId: '490164', videoId: '808903b8-30ff-49df-b389-1f2baeef0ea7' },
  ],
  [
    'https://player.mediadelivery.net/embed/490164/808903b8-30ff-49df-b389-1f2baeef0ea7?t=1m30s&autoplay=false',
    'video',
    { libraryId: '490164', videoId: '808903b8-30ff-49df-b389-1f2baeef0ea7', t: '1m30s' },
  ],
  [
    'https://iframe.mediadelivery.net/embed/490164/808903b8-30ff-49df-b389-1f2baeef0ea7?autoplay=false&loop=false&muted=false&preload=true&responsive=true',
    'video',
    {
      scheme: 'https',
      host: 'iframe.mediadelivery.net',
      libraryId: '490164',
      videoId: '808903b8-30ff-49df-b389-1f2baeef0ea7',
      loop: 'false',
    },
  ],
  [
    'https://player.mediadelivery.net/play/490164/808903b8-30ff-49df-b389-1f2baeef0ea7',
    'video',
    {
      scheme: 'https',
      host: 'player.mediadelivery.net',
      libraryId: '490164',
      videoId: '808903b8-30ff-49df-b389-1f2baeef0ea7',
    },
  ],
  [
    'https://iframe.mediadelivery.net/play/54257/cb983aec-cd8d-4c21-a2a5-937a077ad47f?autoplay=true&loop=false&muted=false&preload=true&responsive=true&chromecast=true',
    'video',
    {
      scheme: 'https',
      host: 'iframe.mediadelivery.net',
      libraryId: '54257',
      videoId: 'cb983aec-cd8d-4c21-a2a5-937a077ad47f',
      loop: 'false',
    },
  ],
  [
    'https://video.bunnycdn.com/play/490164/808903b8-30ff-49df-b389-1f2baeef0ea7',
    'video',
    {
      scheme: 'https',
      host: 'video.bunnycdn.com',
      libraryId: '490164',
      videoId: '808903b8-30ff-49df-b389-1f2baeef0ea7',
    },
  ],
  [
    'https://player.mediadelivery.net/embed/759/eb1c4f77-0cda-46be-b47d-1118ad7c2ffe?token=5a5de480db5d14ed30717a3e849c7148a998fa42b0c267774756558e2de99eee&expires=1456761770',
    'video',
    {
      libraryId: '759',
      videoId: 'eb1c4f77-0cda-46be-b47d-1118ad7c2ffe',
      token: '5a5de480db5d14ed30717a3e849c7148a998fa42b0c267774756558e2de99eee',
      expires: '1456761770',
    },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://player.mediadelivery.net/EMBED/490164/808903b8-30ff-49df-b389-1f2baeef0ea7',
    'video',
    { libraryId: '490164', videoId: '808903b8-30ff-49df-b389-1f2baeef0ea7' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://iframe.mediadelivery.net/watch/490164/808903b8-30ff-49df-b389-1f2baeef0ea7',
  'https://iframe.mediadelivery.net/x/embed/490164/808903b8-30ff-49df-b389-1f2baeef0ea7',
  'https://player.mediadelivery.net/embed/490164/808903b8-30ff-49df-b389-1f2baeef0ea7/extra',
  'https://player.mediadelivery.net/embed/490164',
  'https://player.mediadelivery.net/embed/490164/808903b8-30ff-49df-b389-1f2baeef0ea7/',
  'https://evil.test/embed/490164/808903b8-30ff-49df-b389-1f2baeef0ea7',
  'https://player.mediadelivery.net.evil.test/embed/490164/808903b8-30ff-49df-b389-1f2baeef0ea7',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://iframe.mediadelivery.net/embed/490164/808903b8-30ff-49df-b389-1f2baeef0ea7?autoplay=false&loop=false&muted=false&preload=true&responsive=true',
    'https://player.mediadelivery.net/embed/490164/808903b8-30ff-49df-b389-1f2baeef0ea7?loop=false',
  ],
  [
    'https://player.mediadelivery.net/play/490164/808903b8-30ff-49df-b389-1f2baeef0ea7',
    'https://player.mediadelivery.net/embed/490164/808903b8-30ff-49df-b389-1f2baeef0ea7',
  ],
  [
    'https://video.bunnycdn.com/embed/490164/808903b8-30ff-49df-b389-1f2baeef0ea7?t=90',
    'https://player.mediadelivery.net/embed/490164/808903b8-30ff-49df-b389-1f2baeef0ea7?t=90',
  ],
  [
    'https://player.mediadelivery.net/embed/490164/808903b8-30ff-49df-b389-1f2baeef0ea7?utm_source=newsletter',
    'https://player.mediadelivery.net/embed/490164/808903b8-30ff-49df-b389-1f2baeef0ea7',
  ],
  [
    'https://player.mediadelivery.net/embed/759/eb1c4f77-0cda-46be-b47d-1118ad7c2ffe?autoplay=true&token=5a5de480db5d14ed30717a3e849c7148a998fa42b0c267774756558e2de99eee&expires=1456761770',
    'https://player.mediadelivery.net/embed/759/eb1c4f77-0cda-46be-b47d-1118ad7c2ffe?token=5a5de480db5d14ed30717a3e849c7148a998fa42b0c267774756558e2de99eee&expires=1456761770',
  ],
]

describe('bunnystream', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(bunnystream, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(bunnystream.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(bunnystream, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(bunnystream, [value, key, params], true)
    })
  })
})
