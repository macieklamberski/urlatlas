import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { redcircle } from './redcircle.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://redcircle.com/embedded-player/sh/638d4a39-ade6-47d8-9dd2-aa1cc5bef21a/ep/cb6cd735-0017-48dd-b387-ecc8a20818e5',
    'episode',
    {
      showUuid: '638d4a39-ade6-47d8-9dd2-aa1cc5bef21a',
      episodeUuid: 'cb6cd735-0017-48dd-b387-ecc8a20818e5',
    },
  ],
  [
    'https://api.podcache.net/embedded-player/sh/638d4a39-ade6-47d8-9dd2-aa1cc5bef21a/ep/cb6cd735-0017-48dd-b387-ecc8a20818e5',
    'episode',
    {
      scheme: 'https',
      host: 'api.podcache.net',
      showUuid: '638d4a39-ade6-47d8-9dd2-aa1cc5bef21a',
      episodeUuid: 'cb6cd735-0017-48dd-b387-ecc8a20818e5',
    },
  ],
  [
    'https://redcircle.com/shows/638d4a39-ade6-47d8-9dd2-aa1cc5bef21a/episodes/cb6cd735-0017-48dd-b387-ecc8a20818e5',
    'episode',
    {
      showUuid: '638d4a39-ade6-47d8-9dd2-aa1cc5bef21a',
      episodeUuid: 'cb6cd735-0017-48dd-b387-ecc8a20818e5',
    },
  ],
  [
    'https://redcircle.com/embedded-show-webplayer/7bc4f231-9280-445a-a62b-b5727083ddca?theme=dark',
    'show',
    { showUuid: '7bc4f231-9280-445a-a62b-b5727083ddca' },
  ],
  [
    'https://redcircle.com/shows/7bc4f231-9280-445a-a62b-b5727083ddca',
    'show',
    { showUuid: '7bc4f231-9280-445a-a62b-b5727083ddca' },
  ],
  [
    'https://api.podcache.net/embedded-show-player/sh/7bc4f231-9280-445a-a62b-b5727083ddca',
    'show',
    { showUuid: '7bc4f231-9280-445a-a62b-b5727083ddca' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://redcircle.com/embedded-player/sh/638d4a39-ade6-47d8-9dd2-aa1cc5bef21a/ep/cb6cd735-0017-48dd-b387-ecc8a20818e5/',
    'episode',
    {
      showUuid: '638d4a39-ade6-47d8-9dd2-aa1cc5bef21a',
      episodeUuid: 'cb6cd735-0017-48dd-b387-ecc8a20818e5',
    },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://redcircle.com/embedded-player/sh/638d4a39-ade6-47d8-9dd2-aa1cc5bef21a/ep/latest',
  'https://redcircle.com/Embedded-Player/sh/638d4a39-ade6-47d8-9dd2-aa1cc5bef21a/ep/cb6cd735-0017-48dd-b387-ecc8a20818e5',
  'https://redcircle.com/embedded-player/show/638d4a39-ade6-47d8-9dd2-aa1cc5bef21a/ep/cb6cd735-0017-48dd-b387-ecc8a20818e5',
  'https://redcircle.com/embedded-player/sh/638d4a39-ade6-47d8-9dd2-aa1cc5bef21a',
  'https://redcircle.com/embedded-show-player/sh/7bc4f231-9280-445a-a62b-b5727083ddca',
  'https://api.podcache.net/embedded-show-player/sh/my-show',
  'https://redcircle.com/constructor/sh/638d4a39-ade6-47d8-9dd2-aa1cc5bef21a/ep/cb6cd735-0017-48dd-b387-ecc8a20818e5',
  'https://evil.test/embedded-player/sh/638d4a39-ade6-47d8-9dd2-aa1cc5bef21a/ep/cb6cd735-0017-48dd-b387-ecc8a20818e5',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://api.podcache.net/embedded-player/sh/638d4a39-ade6-47d8-9dd2-aa1cc5bef21a/ep/cb6cd735-0017-48dd-b387-ecc8a20818e5',
    'https://redcircle.com/embedded-player/sh/638d4a39-ade6-47d8-9dd2-aa1cc5bef21a/ep/cb6cd735-0017-48dd-b387-ecc8a20818e5',
  ],
  [
    'https://redcircle.com/embedded-player/sh/638d4a39-ade6-47d8-9dd2-aa1cc5bef21a/ep/cb6cd735-0017-48dd-b387-ecc8a20818e5?utm_source=rss',
    'https://redcircle.com/embedded-player/sh/638d4a39-ade6-47d8-9dd2-aa1cc5bef21a/ep/cb6cd735-0017-48dd-b387-ecc8a20818e5',
  ],
  [
    'https://redcircle.com/shows/7bc4f231-9280-445a-a62b-b5727083ddca',
    'https://redcircle.com/embedded-show-webplayer/7bc4f231-9280-445a-a62b-b5727083ddca',
  ],
  [
    'https://api.podcache.net/embedded-show-player/sh/7bc4f231-9280-445a-a62b-b5727083ddca?theme=light',
    'https://redcircle.com/embedded-show-webplayer/7bc4f231-9280-445a-a62b-b5727083ddca',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.redcircle.com/embedded-show-webplayer/7bc4f231-9280-445a-a62b-b5727083ddca',
    'https://redcircle.com/embedded-show-webplayer/7bc4f231-9280-445a-a62b-b5727083ddca',
  ],
]

describe('redcircle', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(redcircle, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(redcircle.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(redcircle, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(redcircle, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(redcircle, [value, expected], true)
    })
  })
})
