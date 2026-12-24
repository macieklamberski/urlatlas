import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { bandcamp } from './bandcamp.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://bandcamp.com/EmbeddedPlayer/album=1196866932/size=large/tracklist=false/artwork=small/',
    'album',
    { album: '1196866932' },
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/album=1196866932/size=large/bgcol=333333/linkcol=4ec5ec/tracklist=false/artwork=small/transparent=true/',
    'album',
    {
      album: '1196866932',
      rest: 'size=large/bgcol=333333/linkcol=4ec5ec/tracklist=false/artwork=small/transparent=true/',
    },
  ],
  ['https://bandcamp.com/EmbeddedPlayer/?album=1196866932', 'album', { album: '1196866932' }],
  ['https://bandcamp.com/VideoEmbed?album=2545703459', 'album', { album: '2545703459' }],
  [
    'https://bandcamp.com/EmbeddedPlayer/album=1866610573/size=large/bgcol=ffffff/linkcol=0687f5/transparent=true/tracklist=true/tracks=1112563518,682497575,1160362223,1285506387,4133464774/esig=7adbc523e32b7a4fee12470d506dc15a/',
    'album',
    {
      album: '1866610573',
      rest: 'size=large/bgcol=ffffff/linkcol=0687f5/transparent=true/tracklist=true/tracks=1112563518,682497575,1160362223,1285506387,4133464774/esig=7adbc523e32b7a4fee12470d506dc15a/',
    },
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/album=2182110545/size=large/bgcol=333333/linkcol=4ec5ec/tracklist=false/artwork=small/t=38/transparent=true/',
    'album',
    {
      album: '2182110545',
      options: 'size=large/bgcol=333333/linkcol=4ec5ec/tracklist=false/artwork=small',
      start: '38',
      rest: 'transparent=true/',
    },
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/album=1578579597/size=large/bgcol=333333/tracklist=false/artwork=small/track=1637967854/transparent=true/',
    'track',
    {
      album: '1578579597',
      options: 'size=large/bgcol=333333/tracklist=false/artwork=small',
      track: '1637967854',
      rest: 'transparent=true/',
    },
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/track=2747530839/',
    'track',
    { album: '2568747696', track: '2747530839' },
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/album=3807347294/size=large/bgcol=ffffff/linkcol=0687f5/artwork=small/transparent=true/tracklist=false/tracks=2464352004/esig=76671557f3fab5a5a868dbbabaa73d70/',
    'track',
    {
      album: '3807347294',
      options:
        'size=large/bgcol=ffffff/linkcol=0687f5/artwork=small/transparent=true/tracklist=false',
      track: '2464352004',
      rest: 'esig=76671557f3fab5a5a868dbbabaa73d70/',
    },
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/v=2/track=2747530839/album=2568747696/size=large/bgcol=ffffff/',
    'track',
    { track: '2747530839', album: '2568747696', rest: 'size=large/bgcol=ffffff/' },
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/track=1637967854/size=large/tracklist=false/artwork=small/',
    'track',
    { track: '1637967854' },
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/track=42/size=tall/',
    'track',
    { track: '42', rest: 'size=tall/' },
  ],
  [
    'https://bandcamp.com/VideoEmbed?track=2729551355&bgcol=333333&linkcol=e99708',
    'video',
    { track: '2729551355' },
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/size=large/bgcol=ffffff/linkcol=333333/tracklist=false/artwork=small/track=1637967854/transparent=true/',
    'track',
    {
      options: 'size=large/bgcol=ffffff/linkcol=333333/tracklist=false/artwork=small',
      track: '1637967854',
      rest: 'transparent=true/',
    },
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/size=large/bgcol=ffffff/linkcol=333333/tracklist=false/artwork=small/album=1578579597/',
    'album',
    {
      options: 'size=large/bgcol=ffffff/linkcol=333333/tracklist=false/artwork=small',
      album: '1578579597',
    },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  [
    'https://bandcamp.com/EmbeddedPlayer/ALBUM=3373381116/size=large/',
    'album',
    { album: '3373381116', rest: 'size=large/' },
  ],
  ['https://bandcamp.com/EmbeddedPlayer/album=1196866932', 'album', { album: '1196866932' }],
]

const refusedEmbedValues: Array<string> = [
  'https://bandcamp.com/EmbeddedPlayer/size=small/bgcol=ffffff/',
  'https://bandcamp.com/EmbeddedPlayer/album=123%2F..%2Fx/size=large/tracklist=false/artwork=small/',
  'https://bandcamp.com/EmbeddedPlayer/?album=123%2F..%2Fx',
  'https://bandcamp.com/VideoEmbed?bgcol=ffffff',
  'http://myexpansiveawareness.bandcamp.com/album/do-you-wanna-be-rich',
  'https://example.com/EmbeddedPlayer/album=42/',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'http://bandcamp.com/EmbeddedPlayer.swf/track=3674563552/size=short/bgcol=FFFFFF/linkcol=4285BB/',
    'https://bandcamp.com/EmbeddedPlayer/track=3674563552/size=large/tracklist=false/artwork=small/',
  ],
  [
    'http://bandcamp.com/EmbeddedPlayer.swf/album=72642761/size=venti/bgcol=FFFFFF/linkcol=4285BB/',
    'https://bandcamp.com/EmbeddedPlayer/album=72642761/size=large/tracklist=false/artwork=small/',
  ],
  [
    'http://bandcamp.com/EmbeddedPlayer.swf/size=venti/album=2116810143/',
    'https://bandcamp.com/EmbeddedPlayer/album=2116810143/size=large/tracklist=false/artwork=small/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/album=4173511610/size=large/bgcol=ffffff/linkcol=0687f5/minimal=true/transparent=true/',
    'https://bandcamp.com/EmbeddedPlayer/album=4173511610/size=large/tracklist=false/artwork=small/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/album=506020072/size=large/bgcol=333333/linkcol=4ec5ec/package=4229575847/transparent=true/',
    'https://bandcamp.com/EmbeddedPlayer/album=506020072/size=large/tracklist=false/artwork=small/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/album=1866610573/size=large/bgcol=ffffff/linkcol=0687f5/transparent=true/tracklist=true/tracks=1112563518,682497575,1160362223,1285506387,4133464774/esig=7adbc523e32b7a4fee12470d506dc15a/',
    'https://bandcamp.com/EmbeddedPlayer/album=1866610573/size=large/tracklist=false/artwork=small/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/album=42/t=3/?utm_source=feed',
    'https://bandcamp.com/EmbeddedPlayer/album=42/size=large/tracklist=false/artwork=small/t=3/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/album=1578579597/size=large/bgcol=333333/tracklist=false/artwork=small/track=1637967854/transparent=true/',
    'https://bandcamp.com/EmbeddedPlayer/album=1578579597/size=large/tracklist=false/artwork=small/track=1637967854/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/album=3807347294/size=large/bgcol=ffffff/linkcol=0687f5/artwork=small/transparent=true/tracklist=false/tracks=2464352004/esig=76671557f3fab5a5a868dbbabaa73d70/',
    'https://bandcamp.com/EmbeddedPlayer/album=3807347294/size=large/tracklist=false/artwork=small/track=2464352004/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/v=2/track=2747530839/album=2568747696/size=large/bgcol=ffffff/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/track=2747530839/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/track=42/size=tall/',
    'https://bandcamp.com/EmbeddedPlayer/track=42/size=large/tracklist=false/artwork=small/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/size=large/bgcol=ffffff/linkcol=333333/tracklist=false/artwork=small/track=1637967854/transparent=true/',
    'https://bandcamp.com/EmbeddedPlayer/track=1637967854/size=large/tracklist=false/artwork=small/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/size=large/bgcol=ffffff/linkcol=333333/tracklist=false/artwork=small/album=1578579597/transparent=true/',
    'https://bandcamp.com/EmbeddedPlayer/album=1578579597/size=large/tracklist=false/artwork=small/',
  ],
  [
    'https://bandcamp.com/VideoEmbed?album=2545703459',
    'https://bandcamp.com/EmbeddedPlayer/album=2545703459/size=large/tracklist=false/artwork=small/',
  ],
  [
    'https://bandcamp.com/VideoEmbed?track=1959185434&bgcol=ffffff',
    'https://bandcamp.com/VideoEmbed?track=1959185434',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/track=2747530839/transparent=true/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/track=2747530839/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/track=2747530839/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/track=2747530839/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=small/bgcol=ffffff/track=2747530839/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/track=2747530839/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/v=2/track=2747530839/album=2568747696/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/track=2747530839/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/album=2182110545/size=large/bgcol=333333/artwork=small/t=38/',
    'https://bandcamp.com/EmbeddedPlayer/album=2182110545/size=large/tracklist=false/artwork=small/t=38/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/album=2182110545/t=38/transparent=true/',
    'https://bandcamp.com/EmbeddedPlayer/album=2182110545/size=large/tracklist=false/artwork=small/t=38/',
  ],
  [
    'http://bandcamp.com/EmbeddedPlayer.swf/album=72642761/',
    'https://bandcamp.com/EmbeddedPlayer/album=72642761/size=large/tracklist=false/artwork=small/',
  ],
  [
    'http://bandcamp.com/EmbeddedPlayer.swf/size=venti/album=2116810143/bgcol=FFFFFF/',
    'https://bandcamp.com/EmbeddedPlayer/album=2116810143/size=large/tracklist=false/artwork=small/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/track=1637967854/',
    'https://bandcamp.com/EmbeddedPlayer/track=1637967854/size=large/tracklist=false/artwork=small/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/?track=1637967854',
    'https://bandcamp.com/EmbeddedPlayer/track=1637967854/size=large/tracklist=false/artwork=small/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/size=large/bgcol=ffffff/artwork=small/track=1637967854/',
    'https://bandcamp.com/EmbeddedPlayer/track=1637967854/size=large/tracklist=false/artwork=small/',
  ],
  [
    'http://bandcamp.com/EmbeddedPlayer.swf/track=3674563552/',
    'https://bandcamp.com/EmbeddedPlayer/track=3674563552/size=large/tracklist=false/artwork=small/',
  ],
  [
    'http://bandcamp.com/EmbeddedPlayer.swf/size=short/track=3674563552/bgcol=FFFFFF/',
    'https://bandcamp.com/EmbeddedPlayer/track=3674563552/size=large/tracklist=false/artwork=small/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer.html/album=2568747696/size=large/bgcol=ffffff/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer.html/album=2568747696/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer.html/size=large/bgcol=ffffff/album=2568747696/transparent=true/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer.html/size=large/album=2568747696/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer.html/track=1637967854/size=large/bgcol=ffffff/',
    'https://bandcamp.com/EmbeddedPlayer/track=1637967854/size=large/tracklist=false/artwork=small/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer.html/track=1637967854/',
    'https://bandcamp.com/EmbeddedPlayer/track=1637967854/size=large/tracklist=false/artwork=small/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer.html/size=large/bgcol=ffffff/track=1637967854/transparent=true/',
    'https://bandcamp.com/EmbeddedPlayer/track=1637967854/size=large/tracklist=false/artwork=small/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer.html/size=large/track=1637967854/',
    'https://bandcamp.com/EmbeddedPlayer/track=1637967854/size=large/tracklist=false/artwork=small/',
  ],
  [
    'http://bandcamp.com/EmbeddedPlayer.swf/album=2568747696/size=large/bgcol=ffffff/track=2747530839/transparent=true/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/track=2747530839/',
  ],
  [
    'http://bandcamp.com/EmbeddedPlayer.swf/album=2568747696/size=large/track=2747530839/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/track=2747530839/',
  ],
  [
    'http://bandcamp.com/EmbeddedPlayer.swf/album=2568747696/track=2747530839/transparent=true/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/track=2747530839/',
  ],
  [
    'http://bandcamp.com/EmbeddedPlayer.swf/album=2568747696/track=2747530839/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/track=2747530839/',
  ],
  [
    'http://bandcamp.com/EmbeddedPlayer.swf/album=2568747696/size=large/bgcol=ffffff/t=2/transparent=true/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/t=2/',
  ],
  [
    'http://bandcamp.com/EmbeddedPlayer.swf/album=2568747696/size=large/t=2/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/t=2/',
  ],
  [
    'http://bandcamp.com/EmbeddedPlayer.swf/album=2568747696/t=2/transparent=true/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/t=2/',
  ],
  [
    'http://bandcamp.com/EmbeddedPlayer.swf/album=2568747696/t=2/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/t=2/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer.html/album=2568747696/size=large/bgcol=ffffff/track=2747530839/transparent=true/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/track=2747530839/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer.html/album=2568747696/size=large/track=2747530839/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/track=2747530839/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer.html/album=2568747696/track=2747530839/transparent=true/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/track=2747530839/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer.html/album=2568747696/track=2747530839/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/track=2747530839/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer.html/album=2568747696/size=large/bgcol=ffffff/t=2/transparent=true/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/t=2/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer.html/album=2568747696/size=large/t=2/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/t=2/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer.html/album=2568747696/t=2/transparent=true/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/t=2/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer.html/album=2568747696/t=2/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/t=2/',
  ],
  [
    'http://bandcamp.com/EmbeddedPlayer.swf/v=2/track=2747530839/album=2568747696/size=large/bgcol=ffffff/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/track=2747530839/',
  ],
  [
    'http://bandcamp.com/EmbeddedPlayer.swf/v=2/track=2747530839/album=2568747696/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/track=2747530839/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer.html/v=2/track=2747530839/album=2568747696/size=large/bgcol=ffffff/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/track=2747530839/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer.html/v=2/track=2747530839/album=2568747696/',
    'https://bandcamp.com/EmbeddedPlayer/album=2568747696/size=large/tracklist=false/artwork=small/track=2747530839/',
  ],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.bandcamp.com/EmbeddedPlayer/album=1196866932/size=large/tracklist=false/artwork=small/',
    'https://bandcamp.com/EmbeddedPlayer/album=1196866932/size=large/tracklist=false/artwork=small/',
  ],
  [
    'http://bandcamp.com/EmbeddedPlayer.swf/size=venti/track=3670904861',
    'https://bandcamp.com/EmbeddedPlayer/track=3670904861/size=large/tracklist=false/artwork=small/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/ALBUM=3373381116/size=large/',
    'https://bandcamp.com/EmbeddedPlayer/album=3373381116/size=large/tracklist=false/artwork=small/',
  ],
  [
    'https://bandcamp.com/EmbeddedPlayer/album=1196866932',
    'https://bandcamp.com/EmbeddedPlayer/album=1196866932/size=large/tracklist=false/artwork=small/',
  ],
]

describe('bandcamp', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(bandcamp, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(bandcamp.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(bandcamp, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(bandcamp, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(bandcamp, [value, expected], true)
    })
  })
})
