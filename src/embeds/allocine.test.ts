import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { allocine } from './allocine.js'

const playerCases: Array<PlayerCase> = [
  ['https://player.allocine.fr/19546104.html', 'video', { cmedia: '19546104' }],
  [
    'https://www.allocine.fr/_video/iblogvision.aspx?cmedia=19567053',
    'video',
    { cmedia: '19567053' },
  ],
  ['http://www.allocine.fr/blogvision/18822093', 'video', { cmedia: '18822093' }],
  [
    'https://www.allocine.fr/video/player_gen_cmedia=19601763&cfilm=300083.html',
    'video',
    { cmedia: '19601763', film: '300083' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://allocine.fr/_video/iblogvision.aspx?cmedia=19546104', 'video', { cmedia: '19546104' }],
]

const refusedPlayerValues: Array<string> = [
  'https://player.allocine.fr/19546104',
  'https://player.allocine.fr/19546104.html/extra',
  'https://player.allocine.fr/video/19546104.html',
  'https://www.allocine.fr/19546104.html',
  'https://www.allocine.fr/_video/iblogvision.aspx',
  'https://www.allocine.fr/_video/iblogvision.aspx/extra?cmedia=19546104',
  'https://www.allocine.fr/fr/_video/iblogvision.aspx?cmedia=19546104',
  'https://www.allocine.fr/blogvision/',
  'https://www.allocine.fr/blogvision/18823127/extra',
  'https://www.allocine.fr/video/blogvision/18823127',
  'https://www.allocine.fr/BLOGVISION/18823127',
  'https://evil.test/_video/iblogvision.aspx?cmedia=19567053',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://www.allocine.fr/_video/iblogvision.aspx?cmedia=19572359&autoplay=1&utm_source=feed',
    'https://player.allocine.fr/19572359.html',
  ],
  ['http://www.allocine.fr/blogvision/19349765', 'https://player.allocine.fr/19349765.html'],
  ['http://player.allocine.fr/19548663.html', 'https://player.allocine.fr/19548663.html'],
  [
    'https://www.allocine.fr/video/player_gen_cmedia=19601763&cfilm=300083.html',
    'https://player.allocine.fr/19601763.html',
  ],
]

describe('allocine', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(allocine, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(allocine.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(allocine, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(allocine, [value, key, params], true)
    })
  })
})
