import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { facebook } from './facebook.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=10153231379946729',
    'video',
    { videoId: '10153231379946729' },
  ],
  [
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/dale.ghent/videos/1547460739144960/&t=1',
    'video',
    {
      scheme: 'https',
      host: 'www.facebook.com',
      origin: 'https://www.facebook.com',
      page: 'dale.ghent',
      videoId: '1547460739144960',
      t: '1',
    },
  ],
  [
    'https://www.facebook.com/watch/?v=835543906514182',
    'video',
    { scheme: 'https', host: 'www.facebook.com', videoId: '835543906514182' },
  ],
  [
    'https://www.facebook.com/100067727304035/videos/797784661900446/',
    'video',
    {
      scheme: 'https',
      host: 'www.facebook.com',
      page: '100067727304035',
      videoId: '797784661900446',
    },
  ],
  [
    'https://www.facebook.com/video/embed?video_id=835543906514182',
    'video',
    { scheme: 'https', host: 'www.facebook.com', videoId: '835543906514182' },
  ],
  [
    'http://www.facebook.com/v/377994148950512',
    'video',
    { scheme: 'http', host: 'www.facebook.com', videoId: '377994148950512' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.facebook.com/nasa/videos/',
  'https://www.facebook.com/help/videos/',
  'https://www.facebook.com/watch',
  'https://www.facebook.com/plugins/video.php?href=https://fb.watch/abcDEF123/',
  'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=../etc',
  'https://www.facebook.com/plugins/video.php?href=https://evil.test/watch/?v=123456',
  'https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fx',
  'https://evil.test/watch/?v=835543906514182',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2Fnolimitblades%2Fvideos%2F835543906514182%2F&show_text=false&width=560&t=0',
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=835543906514182&t=0',
  ],
  [
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/PageName/videos/123/',
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=123',
  ],
  [
    'https://www.facebook.com/watch/?v=835543906514182',
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=835543906514182',
  ],
  [
    'https://www.facebook.com/nolimitblades/videos/835543906514182',
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=835543906514182',
  ],
  [
    'https://www.facebook.com/video/embed?video_id=835543906514182',
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=835543906514182',
  ],
  [
    'http://www.facebook.com/v/203603585296',
    'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v=203603585296',
  ],
]

describe('facebook', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(facebook, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(facebook.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(facebook, [value, expected], false)
  })
})
