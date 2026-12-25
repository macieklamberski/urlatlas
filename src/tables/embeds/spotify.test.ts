import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { spotify } from './spotify.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://open.spotify.com/embed/track/4cOdK2wGLETKBW3PvgPWqT',
    'track',
    { id: '4cOdK2wGLETKBW3PvgPWqT' },
  ],
  [
    'https://open.spotify.com/embed/album/1DFixLWuPkv3KT3TnV35m3',
    'album',
    { id: '1DFixLWuPkv3KT3TnV35m3' },
  ],
  [
    'https://open.spotify.com/embed/playlist/2QyFr1UfIduAkWZI0A5fnC',
    'playlist',
    { id: '2QyFr1UfIduAkWZI0A5fnC' },
  ],
  [
    'https://open.spotify.com/embed/artist/0OdUWJ0sBjDrqHygGUXeCF',
    'artist',
    { id: '0OdUWJ0sBjDrqHygGUXeCF' },
  ],
  [
    'https://open.spotify.com/embed/show/4rOoJ6Egrf8K2IrywzwOMk/video',
    'show',
    { id: '4rOoJ6Egrf8K2IrywzwOMk' },
  ],
  [
    'https://open.spotify.com/embed/episode/3NWIdbGMrQNgbTSVAGUXTA?t=919492',
    'episode',
    { id: '3NWIdbGMrQNgbTSVAGUXTA', t: '919492' },
  ],
  [
    'https://open.spotify.com/embed-podcast/episode/3POP8fAw3I2qhiIWIJEUNr',
    'episode',
    { id: '3POP8fAw3I2qhiIWIJEUNr' },
  ],
  [
    'https://open.spotify.com/intl-fr/track/4cOdK2wGLETKBW3PvgPWqT',
    'track',
    { language: 'fr', id: '4cOdK2wGLETKBW3PvgPWqT' },
  ],
  [
    'https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT',
    'track',
    { id: '4cOdK2wGLETKBW3PvgPWqT' },
  ],
  [
    'https://open.spotify.com/embed/user/ga8/playlist/2QyFr1UfIduAkWZI0A5fnC',
    'playlist',
    { user: 'ga8', id: '2QyFr1UfIduAkWZI0A5fnC' },
  ],
  [
    'https://embed.spotify.com/?uri=spotify:track:4cOdK2wGLETKBW3PvgPWqT',
    'track',
    { id: '4cOdK2wGLETKBW3PvgPWqT' },
  ],
  [
    'https://embed.spotify.com/?uri=spotify:user:ga8:playlist:2QyFr1UfIduAkWZI0A5fnC',
    'playlist',
    { user: 'ga8', id: '2QyFr1UfIduAkWZI0A5fnC' },
  ],
  [
    'https://open.spotify.com/embed?uri=spotify:track:4cOdK2wGLETKBW3PvgPWqT',
    'track',
    { id: '4cOdK2wGLETKBW3PvgPWqT' },
  ],
  [
    'https://open.spotify.com/embed?uri=https%3A%2F%2Fopen.spotify.com%2Ftrack%2F2ikQOoW9SMmgec0xdU94B0',
    'track',
    { id: '2ikQOoW9SMmgec0xdU94B0' },
  ],
  [
    'https://embed.spotify.com/?uri=https%3A%2F%2Fopen.spotify.com%2Ftrack%2F3pJDkE7dIetwRfg9Q97PTM',
    'track',
    { id: '3pJDkE7dIetwRfg9Q97PTM' },
  ],
  [
    'https://open.spotify.com/embed/track?uri=https%3A%2F%2Fopen.spotify.com%2Falbum%2F1DFixLWuPkv3KT3TnV35m3',
    'album',
    { id: '1DFixLWuPkv3KT3TnV35m3' },
  ],
  [
    'https://play.spotify.com/album/4JqsS6Xy0UEdYbOogZyxh2',
    'album',
    { id: '4JqsS6Xy0UEdYbOogZyxh2' },
  ],
  [
    'https://play.spotify.com/user/pgarvin/playlist/0kIIitgk59kQIL3NxnYugs',
    'playlist',
    { user: 'pgarvin', id: '0kIIitgk59kQIL3NxnYugs' },
  ],
  [
    'https://open.spotify.com/embed/prerelease/3UDttS404GqYNa3Z8C4cgw?utm_source=generator',
    'prerelease',
    { id: '3UDttS404GqYNa3Z8C4cgw' },
  ],
  [
    'https://open.spotify.com/embed/album/5rQVe8rVecHbwAKWyeFBIa%3Fsi%3DSHQbq1sJShOmxIE43hDomA',
    'album',
    { id: '5rQVe8rVecHbwAKWyeFBIa', settings: 'si=SHQbq1sJShOmxIE43hDomA' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://open.spotify.com/embed/track/4cOdK2wGLETKBW3PvgPWqT/',
    'track',
    { id: '4cOdK2wGLETKBW3PvgPWqT' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://open.spotify.com/embed/Track/4uLU6hMCjMI75M1A2tKUQC',
  'https://open.spotify.com/user/4cOdK2wGLETKBW3PvgPWqT',
  'https://open.spotify.com/concert/38rJfCcp1DPmGqDbYE3xoR',
  'https://open.spotify.com/embed/toString/4uLU6hMCjMI75M1A2tKUQC',
  'https://open.spotify.com/embed/track',
  'https://open.spotify.com/embed/track/4cOdK2wGLETKBW3PvgPWqT%2Fx',
  'https://open.spotify.com/noembed/track/4cOdK2wGLETKBW3PvgPWqT',
  'https://open.spotify.com/embedded/track/4cOdK2wGLETKBW3PvgPWqT',
  'https://embed.spotify.com/?uri=spotify:track',
  'https://embed.spotify.com/?uri=notspotify:track:4cOdK2wGLETKBW3PvgPWqT',
  'https://open.spotify.com/embed?uri=https%3A%2F%2Fexample.com%2Ftrack%2F2ikQOoW9SMmgec0xdU94B0',
  'https://open.spotify.com/embed/track?uri=https%3A%2F%2Fexample.com%2Falbum%2F1DFixLWuPkv3KT3TnV35m3',
  'https://embed.spotify.com/?uri=https%3A%2F%2Fexample.com%2Ftrack%2F2ikQOoW9SMmgec0xdU94B0',
  'https://evil.test/embed/track/4cOdK2wGLETKBW3PvgPWqT',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://open.spotify.com/embed?uri=spotify:user:crack_magazine:playlist:0tDzxdY5NpkSw94q0K8RJa&theme=white',
    'https://open.spotify.com/embed/playlist/0tDzxdY5NpkSw94q0K8RJa',
  ],
  [
    'https://open.spotify.com/Track/4uLU6hMCjMI75M1A2tKUQC',
    'https://open.spotify.com/embed/track/4uLU6hMCjMI75M1A2tKUQC',
  ],
  [
    'https://open.spotify.com/embed/track/4cOdK2wGLETKBW3PvgPWqT?utm_source=oembed',
    'https://open.spotify.com/embed/track/4cOdK2wGLETKBW3PvgPWqT',
  ],
  [
    'https://open.spotify.com/embed/episode/3NWIdbGMrQNgbTSVAGUXTA?utm_source=generator&t=919492',
    'https://open.spotify.com/embed/episode/3NWIdbGMrQNgbTSVAGUXTA?t=919492',
  ],
  [
    'https://open.spotify.com/embed-podcast/episode/3POP8fAw3I2qhiIWIJEUNr',
    'https://open.spotify.com/embed/episode/3POP8fAw3I2qhiIWIJEUNr',
  ],
  [
    'https://open.spotify.com/embed/show/4rOoJ6Egrf8K2IrywzwOMk/video',
    'https://open.spotify.com/embed/show/4rOoJ6Egrf8K2IrywzwOMk',
  ],
  [
    'https://open.spotify.com/intl-fr/track/4cOdK2wGLETKBW3PvgPWqT',
    'https://open.spotify.com/embed/track/4cOdK2wGLETKBW3PvgPWqT',
  ],
  [
    'https://open.spotify.com/user/ga8/playlist/2QyFr1UfIduAkWZI0A5fnC',
    'https://open.spotify.com/embed/playlist/2QyFr1UfIduAkWZI0A5fnC',
  ],
  [
    'https://embed.spotify.com/?uri=spotify:user:ga8:playlist:2QyFr1UfIduAkWZI0A5fnC',
    'https://open.spotify.com/embed/playlist/2QyFr1UfIduAkWZI0A5fnC',
  ],
  [
    'https://embed.spotify.com/?uri=spotify%3Atrack%3A4cOdK2wGLETKBW3PvgPWqT',
    'https://open.spotify.com/embed/track/4cOdK2wGLETKBW3PvgPWqT',
  ],
  [
    'https://embed.spotify.com/?uri=https://play.spotify.com/album/4JqsS6Xy0UEdYbOogZyxh2',
    'https://open.spotify.com/embed/album/4JqsS6Xy0UEdYbOogZyxh2',
  ],
  [
    'https://open.spotify.com/embed/track?uri=https%3A%2F%2Fopen.spotify.com%2Falbum%2F1DFixLWuPkv3KT3TnV35m3',
    'https://open.spotify.com/embed/album/1DFixLWuPkv3KT3TnV35m3',
  ],
  [
    'https://embed.spotify.com/?uri=http%3A%2F%2Fopen.spotify.com%2Ftrack%2F1YN0e1g07IGbKDeZL37MQF',
    'https://open.spotify.com/embed/track/1YN0e1g07IGbKDeZL37MQF',
  ],
  [
    'https://play.spotify.com/track/3pJDkE7dIetwRfg9Q97PTM',
    'https://open.spotify.com/embed/track/3pJDkE7dIetwRfg9Q97PTM',
  ],
  [
    'http://open.spotify.com/embed/album/1DFixLWuPkv3KT3TnV35m3',
    'https://open.spotify.com/embed/album/1DFixLWuPkv3KT3TnV35m3',
  ],
  [
    'https://open.spotify.com/embed/user/rgenower/playlist/5ITuoKv7dlGpyq0ijh7ahV%3Fsi%3DF0MEgGgRTTuUHCtzJMQg5A',
    'https://open.spotify.com/embed/playlist/5ITuoKv7dlGpyq0ijh7ahV',
  ],
  [
    'https://open.spotify.com/embed?uri=spotify%3Atrack%3A15s3PQjVCiHSwRqSKaqkDw%3Fsi%3Deo9_5bB3RIWd98vnwq6kxg&view=coverart',
    'https://open.spotify.com/embed/track/15s3PQjVCiHSwRqSKaqkDw',
  ],
  [
    'https://embed.spotify.com/?uri=spotify:album:6JyNWU5OrHs00ayVrY896l?si=gdjbhWGXRDyUnSr1rbcNJQ&dl_branch=1',
    'https://open.spotify.com/embed/album/6JyNWU5OrHs00ayVrY896l',
  ],
  [
    'https://embed.spotify.com/album/1LCKo13afT7Ax5OhMG6Rt5',
    'https://open.spotify.com/embed/album/1LCKo13afT7Ax5OhMG6Rt5',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://open.spotify.com/embed/artist/0OdUWJ0sBjDrqHygGUXeCF/',
    'https://open.spotify.com/embed/artist/0OdUWJ0sBjDrqHygGUXeCF',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://open.spotify.com/embed/track/4cOdK2wGLETKBW3PvgPWqT',
    'https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT',
  ],
  [
    'https://open.spotify.com/embed/album/1DFixLWuPkv3KT3TnV35m3',
    'https://open.spotify.com/album/1DFixLWuPkv3KT3TnV35m3',
  ],
  [
    'https://open.spotify.com/embed/user/ga8/playlist/2QyFr1UfIduAkWZI0A5fnC',
    'https://open.spotify.com/playlist/2QyFr1UfIduAkWZI0A5fnC',
  ],
  [
    'https://open.spotify.com/embed/artist/0OdUWJ0sBjDrqHygGUXeCF',
    'https://open.spotify.com/artist/0OdUWJ0sBjDrqHygGUXeCF',
  ],
  [
    'https://open.spotify.com/embed/show/4rOoJ6Egrf8K2IrywzwOMk/video',
    'https://open.spotify.com/show/4rOoJ6Egrf8K2IrywzwOMk',
  ],
  [
    'https://open.spotify.com/embed/episode/3NWIdbGMrQNgbTSVAGUXTA?t=919492',
    'https://open.spotify.com/episode/3NWIdbGMrQNgbTSVAGUXTA',
  ],
  [
    'https://open.spotify.com/embed/prerelease/3UDttS404GqYNa3Z8C4cgw',
    'https://open.spotify.com/prerelease/3UDttS404GqYNa3Z8C4cgw',
  ],
]

describe('spotify', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(spotify, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(spotify.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(spotify, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(spotify.getPageUrl(value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(spotify, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(spotify, [value, expected], true)
    })
  })
})
