import { describe, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { bonusLevel } from './bonusLevel.js'

const pageCases: Array<PageCase> = [
  [
    'https://bonuslevel.org/games/game_blockoban_4.html',
    'game',
    { slug: 'blockoban', gameId: '4', scheme: 'https' },
  ],
  [
    'https://bonuslevel.org/games/game_puzzle-it_142.html',
    'game',
    { slug: 'puzzle-it', gameId: '142', scheme: 'https' },
  ],
  ['https://bonuslevel.org/games/', 'games', { scheme: 'https' }],
  ['https://bonuslevel.org/feed/levels_4.html', 'games', { gameId: '4', scheme: 'https' }],
  ['https://bonuslevel.org/feed/', 'games', { scheme: 'https' }],
  ['https://bonuslevel.org/', 'games', { scheme: 'https' }],
  [
    'https://bonuslevel.org/games/play_jellify_155.html',
    'game',
    { slug: 'jellify', gameId: '155', scheme: 'https' },
  ],
  ['https://bonuslevel.org/users/profile_1.html', 'games', { scheme: 'https' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://bonuslevel.org/games/play_jellify_155.html',
    'https://bonuslevel.org/games/game_jellify_155.html',
  ],
  ['https://bonuslevel.org/feed/levels_4.html', 'https://bonuslevel.org/games/'],
]

describe('bonusLevel', () => {
  describe('readUrl', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(bonusLevel, [value, key, params], false)
    })
  })

  describe('getMainUrl', () => {
    it.each(pageMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainUrl(bonusLevel, [value, expected], false)
    })
  })
})
