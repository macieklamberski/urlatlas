import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { nbcnews } from './nbcnews.js'

const playerCases: Array<PlayerCase> = [
  ['https://www.nbcnews.com/news/embedded-video/mmvo265959493641', 'video', { id: '265959493641' }],
  ['https://www.nbcnews.com/embedded-video/mmvo713265731534', 'video', { id: '713265731534' }],
  ['http://www.nbcnews.com/widget/video-embed/713265731534', 'video', { id: '713265731534' }],
  [
    'https://www.nbcnews.com/video/rep-tom-kean-was-treated-for-depression-during-absence-265959493641',
    'video',
    { slug: 'rep-tom-kean-was-treated-for-depression-during-absence', id: '265959493641' },
  ],
  ['https://www.today.com/today/embedded-video/mmvo265371205585', 'video', { id: '265371205585' }],
  ['https://www.today.com/embedded-video/mmvo1244547139528', 'video', { id: '1244547139528' }],
  [
    'https://www.today.com/offsite/jumbo-jumper-yard-pong-games-and-accessories-for-outdoor-fun-1244547139528',
    'video',
    {
      slug: 'jumbo-jumper-yard-pong-games-and-accessories-for-outdoor-fun',
      id: '1244547139528',
    },
  ],
  [
    'https://www.today.com/video/reflecting-pool-faces-new-setback-as-blue-paint-peels-away-265371205585',
    'video',
    { slug: 'reflecting-pool-faces-new-setback-as-blue-paint-peels-away', id: '265371205585' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://www.nbcnews.com/NEWS/EMBEDDED-VIDEO/MMVO265460805743', 'video', { id: '265460805743' }],
  ['https://www.today.com/TODAY/EMBEDDED-VIDEO/MMVO265460805743', 'video', { id: '265460805743' }],
  ['https://www.nbcnews.com/WIDGET/VIDEO-EMBED/265460805743', 'video', { id: '265460805743' }],
  [
    'https://www.today.com/OFFSITE/yard-pong-games-1244547139528',
    'video',
    { slug: 'yard-pong-games', id: '1244547139528' },
  ],
  ['https://nbcnews.com/news/embedded-video/mmvo265959493641', 'video', { id: '265959493641' }],
  ['https://today.com/today/embedded-video/mmvo265371205585', 'video', { id: '265371205585' }],
  [
    'https://www.nbcnews.com/news/embedded-video/mmvo265959493641/',
    'video',
    { id: '265959493641' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://www.nbcnews.com/news/embedded-video/265959493641',
  'https://www.nbcnews.com/news/embedded-video/xmmvo265959493641',
  'https://www.today.com/offsite/yard-pong-games-1244547139528abc',
  'https://www.today.com/offsite/yard-pong-games-and-accessories',
  'https://www.nbcnews.com/now/news/embedded-video/mmvo265959493641',
  'https://www.nbcnews.com/politics/congress/rcna123456',
  'http://www.nbcnews.com/id/32545640',
  'https://evil.test/news/embedded-video/mmvo265959493641',
  'https://www.nbcnews.com.evil.test/news/embedded-video/mmvo265959493641',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.nbcnews.com/news/embedded-video/mmvo265959493641?autoplay=true',
    'https://www.nbcnews.com/news/embedded-video/mmvo265959493641',
  ],
  [
    'http://www.nbcnews.com/widget/video-embed/713265731534',
    'https://www.nbcnews.com/news/embedded-video/mmvo713265731534',
  ],
  [
    'https://www.nbcnews.com/video/rep-tom-kean-was-treated-for-depression-during-absence-265959493641',
    'https://www.nbcnews.com/news/embedded-video/mmvo265959493641',
  ],
  [
    'https://www.today.com/offsite/jumbo-jumper-yard-pong-games-and-accessories-for-outdoor-fun-1244547139528',
    'https://www.today.com/today/embedded-video/mmvo1244547139528',
  ],
  [
    'https://www.today.com/embedded-video/mmvo1244547139528',
    'https://www.today.com/today/embedded-video/mmvo1244547139528',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.nbcnews.com/NEWS/EMBEDDED-VIDEO/MMVO265460805743',
    'https://www.nbcnews.com/news/embedded-video/mmvo265460805743',
  ],
  [
    'https://www.today.com/TODAY/EMBEDDED-VIDEO/MMVO265460805743',
    'https://www.today.com/today/embedded-video/mmvo265460805743',
  ],
  [
    'https://www.today.com/OFFSITE/yard-pong-games-1244547139528',
    'https://www.today.com/today/embedded-video/mmvo1244547139528',
  ],
]

describe('nbcnews', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(nbcnews, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(nbcnews.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(nbcnews, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(nbcnews, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(nbcnews, [value, expected], true)
    })
  })
})
