import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { blubrry } from './blubrry.js'

const mediaUrl =
  'https://media.blubrry.com/3924797/b/content.blubrry.com/3924797/JOVENS_CONSERVADORES.mp3'

const playerCases: Array<PlayerCase> = [
  ['https://player.blubrry.com/id/153989314/', 'episode', { episodeId: '153989314' }],
  [
    'https://player.blubrry.com/?podcast_id=153989314&modern=1',
    'episode',
    { episodeId: '153989314' },
  ],
  ['http://player.blubrry.com?podcast_id=19453169', 'episode', { episodeId: '19453169' }],
  [
    'https://blubrry.com/3924797/153989314/',
    'episode',
    { showId: '3924797', episodeId: '153989314' },
  ],
  [`https://player.blubrry.com/?media_url=${mediaUrl}`, 'media', { mediaUrl }],
  [
    `https://player.blubrry.com/?podcast_id=153989314&media_url=${encodeURIComponent(mediaUrl)}&modern=1`,
    'media',
    { podcastId: '153989314', mediaUrl },
  ],
  ['https://player.blubrry.com/3954807/latest/', 'show', { showId: '3954807' }],
  [
    'https://player.blubrry.com/the_posecon_podcast/latest/',
    'show',
    { showId: 'the_posecon_podcast' },
  ],
  ['https://player.blubrry.com/3739323/playlist/', 'playlist', { showId: '3739323' }],
  [
    'https://player.blubrry.com/3739323/playlist/?episodes=5&scroll=0&selectedId=132994802',
    'playlist',
    { showId: '3739323', selectedId: '132994802' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://player.blubrry.com/id/153989314', 'episode', { episodeId: '153989314' }],
  ['https://player.blubrry.com/ID/153989314/', 'episode', { episodeId: '153989314' }],
  ['https://player.blubrry.com/3954807/latest', 'show', { showId: '3954807' }],
  ['https://player.blubrry.com/3954807/LATEST/', 'show', { showId: '3954807' }],
  [
    'https://blubrry.com/3924797/153989314',
    'episode',
    { showId: '3924797', episodeId: '153989314' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://player.blubrry.com/3954807/archive/',
  'https://player.blubrry.com/3954807/latest/extra/',
  'https://player.blubrry.com/embed/3954807/latest/',
  'https://player.blubrry.com/',
  'https://media.blubrry.com/show/ep.mp3',
  'https://blubrry.com/about',
  'https://blubrry.com/3924797/episode-title/',
  'https://blubrry.com/conservadores/153989314/',
  'https://example.com/?powerpress_embed=3443-podcast',
  'https://player.blubrry.com.evil.test/id/153989314/',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://player.blubrry.com/?podcast_id=96123983&modern=1',
    'https://player.blubrry.com/id/96123983/',
  ],
  ['https://blubrry.com/3924797/153989314/', 'https://player.blubrry.com/id/153989314/'],
  ['https://player.blubrry.com/id/153989314/', 'https://player.blubrry.com/id/153989314/'],
  [
    `https://player.blubrry.com/?podcast_id=153989314&media_url=${encodeURIComponent(mediaUrl)}&modern=1`,
    `https://player.blubrry.com/?media_url=${mediaUrl}`,
  ],
  [
    'https://player.blubrry.com/3739323/playlist/?utm_source=feed&selectedId=132994802',
    'https://player.blubrry.com/3739323/playlist/?selectedId=132994802',
  ],
  [
    'http://player.blubrry.com/3954807/latest/?selectedId=132994802',
    'https://player.blubrry.com/3954807/latest/',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://player.blubrry.com/id/153989314', 'https://player.blubrry.com/id/153989314/'],
  ['https://player.blubrry.com/ID/153989314/', 'https://player.blubrry.com/id/153989314/'],
  ['https://player.blubrry.com/3954807/Latest/', 'https://player.blubrry.com/3954807/latest/'],
  ['https://blubrry.com/3924797/153989314', 'https://player.blubrry.com/id/153989314/'],
]

describe('blubrry', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(blubrry, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(blubrry.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(blubrry, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(blubrry, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(blubrry, [value, expected], true)
    })
  })
})
