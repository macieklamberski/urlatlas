import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { vidyard } from './vidyard.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://play.vidyard.com/mbaLFAg2MYJXZtKtHPY2sH.html',
    'video',
    { uuid: 'mbaLFAg2MYJXZtKtHPY2sH' },
  ],
  ['https://play.vidyard.com/mbaLFAg2MYJXZtKtHPY2sH', 'video', { uuid: 'mbaLFAg2MYJXZtKtHPY2sH' }],
  [
    'https://play.vidyard.com/Bx22B6hw1HabD7rqhnwTBw.js',
    'video',
    { uuid: 'Bx22B6hw1HabD7rqhnwTBw' },
  ],
  [
    'https://share.vidyard.com/watch/mbaLFAg2MYJXZtKtHPY2sH',
    'video',
    { uuid: 'mbaLFAg2MYJXZtKtHPY2sH' },
  ],
  [
    'https://share.vidyard.com/share/mbaLFAg2MYJXZtKtHPY2sH',
    'video',
    { uuid: 'mbaLFAg2MYJXZtKtHPY2sH' },
  ],
  [
    'https://embed.vidyard.com/share/mbaLFAg2MYJXZtKtHPY2sH',
    'video',
    { uuid: 'mbaLFAg2MYJXZtKtHPY2sH' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://play.vidyard.com/mbaLFAg2MYJXZtKtHPY2sH.HTML',
    'video',
    { uuid: 'mbaLFAg2MYJXZtKtHPY2sH' },
  ],
  [
    'https://share.vidyard.com/watch/mbaLFAg2MYJXZtKtHPY2sH/',
    'video',
    { uuid: 'mbaLFAg2MYJXZtKtHPY2sH' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://play.vidyard.com/mbaLFAg2MYJXZtKtHPY2sH.jpg',
  'https://play.vidyard.com/embed/v4.js',
  'https://play.vidyard.com/embed/gdoa8386mue3jppdkpZc9A.html',
  'https://play.vidyard.com/Bx22B6hw1HabD7rqhnwTBw.js/extra',
  'https://cdn.vidyard.com/thumbnails/mbaLFAg2MYJXZtKtHPY2sH/full.jpg',
  'https://play.vidyard.com.evil.test/gdoa8386mue3jppdkpZc9A.html',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'http://play.vidyard.com/mbaLFAg2MYJXZtKtHPY2sH.html',
    'https://play.vidyard.com/mbaLFAg2MYJXZtKtHPY2sH.html',
  ],
  [
    'https://play.vidyard.com/uetcXuN6F2qR4MPRmjXESt?disable_popouts=1&v=4.3.16&type=inline',
    'https://play.vidyard.com/uetcXuN6F2qR4MPRmjXESt.html',
  ],
  [
    'https://play.vidyard.com/qAuip9KsKRgj4BUfn78FrQ.js?v=3.1.1&type=inline&width=570&height=334',
    'https://play.vidyard.com/qAuip9KsKRgj4BUfn78FrQ.html',
  ],
  [
    'https://embed.vidyard.com/share/mbaLFAg2MYJXZtKtHPY2sH',
    'https://play.vidyard.com/mbaLFAg2MYJXZtKtHPY2sH.html',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://play.vidyard.com/uetcXuN6F2qR4MPRmjXESt?disable_popouts=1&amp;v=4.3.16&amp;type=inline',
    'https://play.vidyard.com/uetcXuN6F2qR4MPRmjXESt.html',
  ],
]

describe('vidyard', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(vidyard, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(vidyard.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(vidyard, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(vidyard, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(vidyard, [value, expected], true)
    })
  })
})
