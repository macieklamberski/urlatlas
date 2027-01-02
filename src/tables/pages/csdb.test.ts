import { describe, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { csdb } from './csdb.js'

const pageCases: Array<PageCase> = [
  ['https://csdb.dk/group/?id=1', 'group', { groupId: '1', scheme: 'https' }],
  ['https://csdb.dk/group/?id=1&show=members', 'group', { groupId: '1', scheme: 'https' }],
  ['https://csdb.dk/rss/groupreleases.php?id=1', 'group', { groupId: '1', scheme: 'https' }],
  [
    'https://csdb.dk/forums/?roomid=7&topicid=181158',
    'topic',
    { roomId: '7', topicId: '181158', scheme: 'https' },
  ],
  [
    'https://csdb.dk/forums/?roomid=7&topicid=181158&firstpostd=181160',
    'topic',
    { roomId: '7', topicId: '181158', scheme: 'https' },
  ],
  ['https://csdb.dk/forums/', 'forum', { scheme: 'https' }],
  ['https://csdb.dk/forums/?roomid=7', 'forum', { scheme: 'https' }],
  [
    'https://csdb.dk/rss/latestforumposts.php?topicid=181158',
    'forum',
    { topicId: '181158', scheme: 'https' },
  ],
  ['https://csdb.dk/latestforumposts.php', 'forum-posts', { scheme: 'https' }],
  ['https://csdb.dk/rss/latestforumposts.php', 'forum-posts', { scheme: 'https' }],
  ['https://csdb.dk/latestreleases.php', 'releases', { scheme: 'https' }],
  ['https://csdb.dk/latestreleases.php?count=25', 'releases', { scheme: 'https' }],
  ['https://csdb.dk/rss/latestreleases.php', 'releases', { scheme: 'https' }],
  [
    'https://csdb.dk/latestadditions.php?type=release',
    'additions',
    { type: 'release', scheme: 'https' },
  ],
  [
    'https://csdb.dk/rss/latestadditions.php?type=release',
    'additions',
    { type: 'release', scheme: 'https' },
  ],
  ['https://csdb.dk/latestcomments.php', 'comments', { scheme: 'https' }],
  ['https://csdb.dk/rss/latestcomments.php', 'comments', { scheme: 'https' }],
  ['https://csdb.dk/upcomingevents.php', 'events', { scheme: 'https' }],
  ['https://csdb.dk/rss/upcomingevents.php', 'events', { scheme: 'https' }],
  ['https://csdb.dk/', 'home', { scheme: 'https' }],
  ['https://csdb.dk/rss/scenenews.php', 'home', { scheme: 'https' }],
  ['https://csdb.dk/scener/?id=37487', 'home', { scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://csdb.dk/group?id=1', 'group', { groupId: '1', scheme: 'https' }],
  ['https://csdb.dk/forums', 'forum', { scheme: 'https' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://csdb.dk/rss/groupreleases.php?id=1', 'https://csdb.dk/group/?id=1'],
  [
    'https://csdb.dk/forums/?roomid=7&topicid=181158&firstpostd=181160',
    'https://csdb.dk/forums/?roomid=7&topicid=181158',
  ],
  ['https://csdb.dk/rss/latestforumposts.php?topicid=181158', 'https://csdb.dk/forums/'],
  ['https://csdb.dk/rss/latestforumposts.php', 'https://csdb.dk/latestforumposts.php'],
  ['https://csdb.dk/rss/latestreleases.php', 'https://csdb.dk/latestreleases.php'],
  [
    'https://csdb.dk/rss/latestadditions.php?type=release',
    'https://csdb.dk/latestadditions.php?type=release',
  ],
  ['https://csdb.dk/rss/latestcomments.php', 'https://csdb.dk/latestcomments.php'],
  ['https://csdb.dk/rss/upcomingevents.php', 'https://csdb.dk/upcomingevents.php'],
]

describe('csdb', () => {
  describe('readUrl', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(csdb, [value, key, params], false)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(csdb, [value, key, params], true)
      })
    })
  })

  describe('getMainUrl', () => {
    it.each(pageMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainUrl(csdb, [value, expected], false)
    })
  })
})
