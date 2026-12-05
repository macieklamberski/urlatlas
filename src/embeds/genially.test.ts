import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { genially } from './genially.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://view.genially.com/60294f8b2ec856159ae0baa5',
    'creation',
    { id: '60294f8b2ec856159ae0baa5' },
  ],
  [
    'https://view.genially.com/60294f8b2ec856159ae0baa5/serduszkowe-cwiczenia',
    'creation',
    { id: '60294f8b2ec856159ae0baa5', slug: 'serduszkowe-cwiczenia' },
  ],
  [
    'https://view.genial.ly/60294f8b2ec856159ae0baa5',
    'creation',
    { id: '60294f8b2ec856159ae0baa5' },
  ],
  [
    'https://www.genial.ly/View/Index/59cc0e1689ef4914f441596a',
    'creation',
    { id: '59cc0e1689ef4914f441596a' },
  ],
  [
    'https://genially.com/View/Index/59cc0e1689ef4914f441596a',
    'creation',
    { id: '59cc0e1689ef4914f441596a' },
  ],
  [
    'https://genially.com/view/60294f8b2ec856159ae0baa5',
    'creation',
    { id: '60294f8b2ec856159ae0baa5' },
  ],
  ['https://genially.com/60294f8b2ec856159ae0baa5', 'creation', { id: '60294f8b2ec856159ae0baa5' }],
  ['https://genially.com/de', 'creation', { id: 'de' }],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://www.genially.com/60294f8b2ec856159ae0baa5',
    'creation',
    { id: '60294f8b2ec856159ae0baa5' },
  ],
  [
    'https://genial.ly/View/Index/59cc0e1689ef4914f441596a',
    'creation',
    { id: '59cc0e1689ef4914f441596a' },
  ],
  [
    'https://www.genial.ly/View/index/59cc0e1689ef4914f441596a',
    'creation',
    { id: '59cc0e1689ef4914f441596a' },
  ],
  [
    'https://genially.com/VIEW/60294f8b2ec856159ae0baa5',
    'creation',
    { id: '60294f8b2ec856159ae0baa5' },
  ],
  [
    'https://genially.com/60294f8b2ec856159ae0baa5/',
    'creation',
    { id: '60294f8b2ec856159ae0baa5' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://genially.com/pricing',
  'https://view.genially.com/not-a-view-id',
  'https://view.genially.com/..%2Fx',
  'https://www.genial.ly/View/Embed/59cc0e1689ef4914f441596a',
  'https://www.genial.ly/Vista/Index/59cc0e1689ef4914f441596a',
  'https://view.genially.com.evil.test/60294f8b2ec856159ae0baa5',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://view.genial.ly/60294f8b2ec856159ae0baa5#?secret=5n2fsT8hDN',
    'https://view.genially.com/60294f8b2ec856159ae0baa5',
  ],
  [
    'https://view.genially.com/60294f8b2ec856159ae0baa5/serduszkowe-cwiczenia',
    'https://view.genially.com/60294f8b2ec856159ae0baa5',
  ],
  [
    'https://www.genial.ly/View/Index/59cc0e1689ef4914f441596a',
    'https://view.genially.com/59cc0e1689ef4914f441596a',
  ],
  [
    'https://genially.com/60294f8b2ec856159ae0baa5',
    'https://view.genially.com/60294f8b2ec856159ae0baa5',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'http://genial.ly/VIEW/INDEX/59cc0e1689ef4914f441596a/',
    'https://view.genially.com/59cc0e1689ef4914f441596a',
  ],
]

describe('genially', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(genially, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(genially.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(genially, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(genially, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(genially, [value, expected], true)
    })
  })
})
