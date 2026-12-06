import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { nytimes } from './nytimes.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://www.nytimes.com/video/players/offsite/index.html?videoId=100000004460561',
    'video',
    { id: '100000004460561' },
  ],
  [
    'https://static01.nyt.com/video/players/offsite/index.html?videoId=100000010648638',
    'video',
    { scheme: 'https', host: 'static01.nyt.com', id: '100000010648638' },
  ],
  [
    'https://graphics8.nytimes.com/video/players/offsite/index.html?videoId=100000004077071',
    'video',
    { scheme: 'https', host: 'graphics8.nytimes.com', id: '100000004077071' },
  ],
  [
    'http://graphics8.nytimes.com/bcvideo/1.0/iframe/embed.html?videoId=1247464583973&playerType=embed',
    'video',
    { scheme: 'http', host: 'graphics8.nytimes.com', id: '1247464583973' },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://www.nytimes.com/video/arts/1247464583973/critics-picks-safe.html',
  'https://www.nytimes.com/video/arts/1247464583973/critics-picks-safe.html?videoId=1247464583973',
  'https://www.nytimes.com/video/players/offsite/index.html',
  'https://evil.test/video/players/offsite/index.html?videoId=100000007370133',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://static01.nyt.com/video/players/offsite/index.html?videoId=100000010648638',
    'https://www.nytimes.com/video/players/offsite/index.html?videoId=100000010648638',
  ],
  [
    'http://graphics8.nytimes.com/bcvideo/1.0/iframe/embed.html?videoId=1247464583973&playerType=embed',
    'https://www.nytimes.com/video/players/offsite/index.html?videoId=1247464583973',
  ],
]

describe('nytimes', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(nytimes, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(nytimes.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(nytimes, [value, expected], false)
  })

  it.todo('should read the video page as the embed', () => {
    // `/video/{section}/{id}/{slug}.html` names the video. Without a check on the id, the page
    // template reads the player path with no `videoId` as the video `offsite`.
  })
})
