import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { blubrry } from './blubrry.js'

const mediaUrl =
  'https://media.blubrry.com/3924797/b/content.blubrry.com/3924797/JOVENS_CONSERVADORES.mp3'

const embedCases: Array<EmbedCase> = [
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
  [
    'https://podcast.show/3924797/episode/153989314/',
    'episode',
    { showId: '3924797', episodeId: '153989314' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://player.blubrry.com/id/153989314', 'episode', { episodeId: '153989314' }],
  ['https://player.blubrry.com/ID/153989314/', 'episode', { episodeId: '153989314' }],
  ['https://player.blubrry.com/3954807/latest', 'show', { showId: '3954807' }],
  ['https://player.blubrry.com/3954807/LATEST/', 'show', { showId: '3954807' }],
  [
    'https://blubrry.com/3924797/153989314',
    'episode',
    { showId: '3924797', episodeId: '153989314' },
  ],
  [
    'https://podcast.show/3924797/episode/153989314',
    'episode',
    { showId: '3924797', episodeId: '153989314' },
  ],
]

const refusedEmbedValues: Array<string> = [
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
  'https://podcast.show/3924797/episode/episode-title/',
  'https://podcast.show/3924797/',
  'https://player.blubrry.com/id/my-title/',
]

const refusedPageValues: Array<string> = [
  'https://podcast.show/my-show/episode/my-title/',
  'https://podcast.show/3924797/episode/my-title/',
  'https://podcast.show/my-show/episode/153989314/',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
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
  ['https://podcast.show/3924797/episode/153989314/', 'https://player.blubrry.com/id/153989314/'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://player.blubrry.com/id/153989314', 'https://player.blubrry.com/id/153989314/'],
  ['https://player.blubrry.com/ID/153989314/', 'https://player.blubrry.com/id/153989314/'],
  ['https://player.blubrry.com/3954807/Latest/', 'https://player.blubrry.com/3954807/latest/'],
  ['https://blubrry.com/3924797/153989314', 'https://player.blubrry.com/id/153989314/'],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  ['https://blubrry.com/3924797/153989314/', 'https://podcast.show/3924797/episode/153989314/'],
  [
    'https://podcast.show/3924797/episode/153989314/',
    'https://podcast.show/3924797/episode/153989314/',
  ],
]

describe('blubrry', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(blubrry, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(blubrry.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(blubrry, [value, expected], false)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(blubrry.getPageUrl(value)).toBe(expected)
  })

  it('should build the page of a player from the show it is passed', () => {
    const value = 'https://player.blubrry.com/id/153989314/'
    const expected = 'https://podcast.show/3924797/episode/153989314/'

    expect(blubrry.getPageUrl(value, { values: { showId: '3924797' } })).toBe(expected)
  })

  it('should read the ids an episode page names', () => {
    const read = blubrry.readPageUrl('https://podcast.show/3924797/episode/153989314/')

    expect(read?.values).toMatchObject({ showId: '3924797', episodeId: '153989314' })
  })

  it('should read the ids the blubrry.com page of an episode names', () => {
    const read = blubrry.readPageUrl('https://blubrry.com/3924797/153989314/')

    expect(read?.values).toMatchObject({ showId: '3924797', episodeId: '153989314' })
  })

  it.each(refusedPageValues)('should read no page from %s', (value) => {
    expect(blubrry.readPageUrl(value)).toBeUndefined()
  })

  it('should build a player that reads back the escapes of its file', () => {
    const value = { mediaUrl: 'https://media.blubrry.com/show/a%23b.mp3' }
    const expected =
      'https://player.blubrry.com/?media_url=https://media.blubrry.com/show/a%2523b.mp3'

    expect(blubrry.buildUrl('media', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(blubrry, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(blubrry, [value, expected], true)
    })
  })
})
