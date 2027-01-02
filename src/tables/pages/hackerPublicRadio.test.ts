import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { hackerPublicRadio } from './hackerPublicRadio.js'

const pageCases: Array<PageCase> = [
  ['https://hackerpublicradio.org/', 'home', {}],
  ['https://hackerpublicradio.org/correspondents/0192.html', 'host', { hostId: '192' }],
  ['https://hackerpublicradio.org/correspondents/0030.html', 'host', { hostId: '30' }],
  ['https://hackerpublicradio.org/correspondents/0007.html', 'host', { hostId: '7' }],
  ['https://hackerpublicradio.org/series/0108.html', 'series', { seriesId: '108' }],
  ['https://hackerpublicradio.org/series/0042.html', 'series', { seriesId: '42' }],
  ['https://hackerpublicradio.org/series/0000.html', 'series', { seriesId: '0' }],
  [
    'https://hackerpublicradio.org/series.php?id=108',
    'series',
    { host: 'hackerpublicradio.org', seriesId: '108' },
  ],
  [
    'https://hackerpublicradio.org/series.php?id=42',
    'series',
    { host: 'hackerpublicradio.org', seriesId: '42' },
  ],
  [
    'https://hackerpublicradio.org/series.php?id=7',
    'series',
    { host: 'hackerpublicradio.org', seriesId: '7' },
  ],
  ['https://hackerpublicradio.org/eps/hpr2707/index.html', 'episode', { episodeNumber: '2707' }],
  [
    'https://hackerpublicradio.org/eps/hpr2707/',
    'episode',
    { host: 'hackerpublicradio.org', episodeNumber: '2707' },
  ],
  [
    'https://hackerpublicradio.org/eps.php?id=2707',
    'episode',
    { host: 'hackerpublicradio.org', episodeNumber: '2707' },
  ],
  ['https://hackerpublicradio.org/eps.php?id=13', 'home', { host: 'hackerpublicradio.org' }],
  ['https://hackerpublicradio.org/rss.php?hostid=0192', 'home', { host: 'hackerpublicradio.org' }],
  ['https://hackerpublicradio.org/rss.php?series=0108', 'home', { host: 'hackerpublicradio.org' }],
  [
    'https://hackerpublicradio.org/hpr_mp3_rss.php?hostid=192',
    'host',
    { host: 'hackerpublicradio.org', feedFile: 'hpr_mp3_rss', hostId: '192' },
  ],
  [
    'https://hackerpublicradio.org/hpr_ogg_rss.php?series=108',
    'series',
    { host: 'hackerpublicradio.org', feedFile: 'hpr_ogg_rss', seriesId: '108' },
  ],
  ['https://hackerpublicradio.org/hpr_mp3_rss.php', 'home', { host: 'hackerpublicradio.org' }],
  ['https://hackerpublicradio.org/eps/index.html', 'all-episodes', {}],
  [
    'https://hackerpublicradio.org/hpr_total_rss.php',
    'all-episodes',
    { host: 'hackerpublicradio.org' },
  ],
  ['https://hackerpublicradio.org/comments_viewer.html', 'comments', {}],
  ['https://hackerpublicradio.org/comments.rss', 'comments', { host: 'hackerpublicradio.org' }],
  [
    'https://hackerpublicradio.org/correspondents/index.html',
    'home',
    { host: 'hackerpublicradio.org' },
  ],
  [
    'https://hackerpublicradio.com/correspondents/0192.html',
    'host',
    { host: 'hackerpublicradio.com', hostId: '192' },
  ],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://hackerpublicradio.org/hpr_mp3_rss.php?hostid=192',
    'https://hackerpublicradio.org/correspondents/0192.html',
  ],
  [
    'https://hackerpublicradio.org/hpr_mp3_rss.php?hostid=30',
    'https://hackerpublicradio.org/correspondents/0030.html',
  ],
  [
    'https://hackerpublicradio.org/hpr_mp3_rss.php?hostid=7',
    'https://hackerpublicradio.org/correspondents/0007.html',
  ],
  [
    'https://hackerpublicradio.org/rss.php?series=108',
    'https://hackerpublicradio.org/series/0108.html',
  ],
  [
    'https://hackerpublicradio.org/rss.php?series=42',
    'https://hackerpublicradio.org/series/0042.html',
  ],
  [
    'https://hackerpublicradio.org/rss.php?series=0',
    'https://hackerpublicradio.org/series/0000.html',
  ],
  [
    'https://hackerpublicradio.org/series.php?id=108',
    'https://hackerpublicradio.org/series/0108.html',
  ],
  [
    'https://hackerpublicradio.org/series.php?id=42',
    'https://hackerpublicradio.org/series/0042.html',
  ],
  [
    'https://hackerpublicradio.org/series.php?id=7',
    'https://hackerpublicradio.org/series/0007.html',
  ],
  [
    'https://hackerpublicradio.com/correspondents/0192.html',
    'https://hackerpublicradio.org/correspondents/0192.html',
  ],
  [
    'https://hackerpublicradio.com/correspondents/0030.html',
    'https://hackerpublicradio.org/correspondents/0030.html',
  ],
  [
    'https://hackerpublicradio.com/correspondents/0007.html',
    'https://hackerpublicradio.org/correspondents/0007.html',
  ],
  [
    'https://hackerpublicradio.com/series/0108.html',
    'https://hackerpublicradio.org/series/0108.html',
  ],
  [
    'https://hackerpublicradio.com/series/0042.html',
    'https://hackerpublicradio.org/series/0042.html',
  ],
  [
    'https://hackerpublicradio.com/series/0007.html',
    'https://hackerpublicradio.org/series/0007.html',
  ],
  [
    'https://hackerpublicradio.com/eps/hpr2707/index.html',
    'https://hackerpublicradio.org/eps/hpr2707/index.html',
  ],
  [
    'https://hackerpublicradio.org/eps.php?id=2707',
    'https://hackerpublicradio.org/eps/hpr2707/index.html',
  ],
  [
    'https://hackerpublicradio.org/hpr_total_rss.php',
    'https://hackerpublicradio.org/eps/index.html',
  ],
  [
    'https://hackerpublicradio.com/hpr_total_ogg_rss.php',
    'https://hackerpublicradio.org/eps/index.html',
  ],
  ['https://hackerpublicradio.com/eps/index.html', 'https://hackerpublicradio.org/eps/index.html'],
  [
    'https://hackerpublicradio.com/comments_viewer.html',
    'https://hackerpublicradio.org/comments_viewer.html',
  ],
  [
    'https://hackerpublicradio.com/comments.rss',
    'https://hackerpublicradio.org/comments_viewer.html',
  ],
  [
    'https://hackerpublicradio.org/comments_rss.php',
    'https://hackerpublicradio.org/comments_viewer.html',
  ],
  ['https://hackerpublicradio.org/rss-future.php', 'https://hackerpublicradio.org/'],
  ['https://hackerpublicradio.org/correspondents/index.html', 'https://hackerpublicradio.org/'],
]

describe('hackerPublicRadio', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(hackerPublicRadio, [value, key, params], false)
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(hackerPublicRadio.getMainUrl(value)).toBe(expected)
  })
})
