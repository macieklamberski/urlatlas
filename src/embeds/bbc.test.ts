import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { bbc } from './bbc.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://www.bbc.com/news/av-embeds/46292361/vpid/p06sf6tr',
    'news',
    { articleNumber: '46292361', pid: 'p06sf6tr' },
  ],
  [
    'https://www.bbc.com/ws/av-embeds/articles/cy8k2nd7e9no/p0lq8w8f/en-GB',
    'worldService',
    { article: 'cy8k2nd7e9no', pid: 'p0lq8w8f', language: 'en-GB' },
  ],
  ['https://www.bbc.co.uk/programmes/p01tclqw/player', 'programme', { pid: 'p01tclqw' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://bbc.com/news/av-embeds/46292361/vpid/p06sf6tr',
    'news',
    { articleNumber: '46292361', pid: 'p06sf6tr' },
  ],
  ['https://www.bbc.co.uk/programmes/p01tclqw/player/', 'programme', { pid: 'p01tclqw' }],
  [
    'http://www.bbc.co.uk/iplayer/playlist/p00l180n/suppress_masterbrand/suppress_related_episodes',
    'programme',
    { scheme: 'http', host: 'www.bbc.co.uk', pid: 'p00l180n' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.bbc.com/news/av-embeds/cx2g0z9q7lno/vpid/p06sf6tr',
  'https://www.bbc.com/news/av/embed/p06sf6tr/av-embeds',
  'https://www.bbc.com/news/av/embed/p06sf6tr',
  'https://www.bbc.com/news/av-embeds/46292361/vpid/',
  'https://www.bbc.com/news/av/science-environment-47799042',
  'https://www.bbc.com/ws/av-embeds/articles/cy8k2nd7e9no/en-GB/',
  'https://www.bbc.co.uk/PROGRAMMES/p01tclqw/PLAYER',
  'https://www.bbc.co.uk/syndicationportal/playlist/index/value/15064396',
  'https://evil.test/news/av/embed/p06sf6tr/46292361',
  'https://evil.test/iplayer/playlist/p017rsj2',
  'https://evil.test/iplayer/playlist/p00l180n/suppress_masterbrand',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.bbc.com/news/av-embeds/4629236104/vpid/p06sf6tr',
    'https://www.bbc.com/news/av-embeds/4629236104/vpid/p06sf6tr',
  ],
  ['https://bbc.co.uk/programmes/p08s3bnj', 'https://www.bbc.co.uk/programmes/p08s3bnj/player'],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.bbc.com/news/av/embed/p06sf6tr/46292361',
    'https://www.bbc.com/news/av-embeds/46292361/vpid/p06sf6tr',
  ],
  [
    'https://www.bbc.co.uk/news/av/embed/p0707cts/47160831',
    'https://www.bbc.com/news/av-embeds/47160831/vpid/p0707cts',
  ],
  [
    'https://www.bbc.co.uk/ws/av-embeds/articles/cy8k2nd7e9no/p0lq8w8f/en-GB/',
    'https://www.bbc.com/ws/av-embeds/articles/cy8k2nd7e9no/p0lq8w8f/en-GB',
  ],
  [
    'http://www.bbc.co.uk/iplayer/playlist/p017rsj2',
    'https://www.bbc.co.uk/programmes/p017rsj2/player',
  ],
  [
    'http://www.bbc.co.uk/comedy/forge-assets/extra/playlist/p0040t7d.xml',
    'https://www.bbc.co.uk/programmes/p0040t7d/player',
  ],
  [
    'http://www.bbc.co.uk/iplayer/playlist/p00l180n/suppress_masterbrand/suppress_related_episodes',
    'https://www.bbc.co.uk/programmes/p00l180n/player',
  ],
  [
    'https://www.bbc.com/programmes/p01tclqw/player',
    'https://www.bbc.co.uk/programmes/p01tclqw/player',
  ],
]

describe('bbc', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(bbc, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(bbc.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(bbc, [value, expected], false)
  })

  it('should build the news player of a clip in an article', () => {
    const value = {
      articleNumber: '46292361',
      pid: 'p06sf6tr',
    }
    const expected = 'https://www.bbc.com/news/av-embeds/46292361/vpid/p06sf6tr'

    expect(bbc.buildUrl('news', value)).toBe(expected)
  })

  it('should build the programmes player of a clip', () => {
    const value = { pid: 'p017rsj2' }
    const expected = 'https://www.bbc.co.uk/programmes/p017rsj2/player'

    expect(bbc.buildUrl('programme', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(bbc, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(bbc, [value, expected], true)
    })
  })
})
