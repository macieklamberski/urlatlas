import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { heyzine } from './heyzine.js'

const playerCases: Array<PlayerCase> = [
  ['https://heyzine.com/flip-book/4db16f598c.html', 'flipbook', { name: '4db16f598c' }],
  ['https://heyzine.com/flip-book/4db16f598c', 'flipbook', { name: '4db16f598c' }],
  ['https://heyzine.com/flip-book/4DB16F598C.html', 'flipbook', { name: '4DB16F598C' }],
  [
    'https://heyzine.com/flip-book/4db16f598c.html#page/4',
    'flipbook',
    { name: '4db16f598c', page: '4' },
  ],
  [
    'https://heyzine.com/flip-book/4db16f598c.html#page/cover',
    'flipbook',
    { name: '4db16f598c', page: 'cover' },
  ],
  ['https://heyzine.com/flip-book/ThroughThePrism', 'flipbook', { name: 'ThroughThePrism' }],
  ['https://heyzine.com/flip-book/ThroughThePrism.html', 'flipbook', { name: 'ThroughThePrism' }],
  [
    'https://heyzine.com/flip-book/AWDF_Malawi_Impact_Story',
    'flipbook',
    { name: 'AWDF_Malawi_Impact_Story' },
  ],
  ['https://cdn.heyzine.com/flip-book/695b82b89c.html', 'flipbook', { name: '695b82b89c' }],
  ['http://heyzine.com/flip-book/4db16f598c.html', 'flipbook', { name: '4db16f598c' }],
  [
    'https://sacommuter.aflip.in/breakmag4.html',
    'flipbook',
    { scheme: 'https', host: 'sacommuter.aflip.in', name: 'breakmag4' },
  ],
  [
    'https://avon-rep.aflip.in/avon-campaign-14-brochure',
    'flipbook',
    { scheme: 'https', host: 'avon-rep.aflip.in', name: 'avon-campaign-14-brochure' },
  ],
  [
    'https://arcandtype.aflip.in/1f38c904b4.html',
    'flipbook',
    { scheme: 'https', host: 'arcandtype.aflip.in', name: '1f38c904b4' },
  ],
  [
    'https://draftcraft.hflip.co/IFFInity-January-2026',
    'flipbook',
    { scheme: 'https', host: 'draftcraft.hflip.co', name: 'IFFInity-January-2026' },
  ],
  [
    'https://mcneelmiami.hflip.co/e31020cf2b.html#page/10',
    'flipbook',
    { scheme: 'https', host: 'mcneelmiami.hflip.co', name: 'e31020cf2b', page: '10' },
  ],
  [
    'https://eccsleurolinkmagazine.aflip.in/eurolinkeccsl#?secret=ur5igZCLXs',
    'flipbook',
    { scheme: 'https', host: 'eccsleurolinkmagazine.aflip.in', name: 'eurolinkeccsl' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://www.heyzine.com/flip-book/695b82b89c.html', 'flipbook', { name: '695b82b89c' }],
  ['https://heyzine.com/flip-book/4db16f598c.html/', 'flipbook', { name: '4db16f598c' }],
  ['https://heyzine.com/FLIP-BOOK/4db16f598c.html', 'flipbook', { name: '4db16f598c' }],
]

const refusedPlayerValues: Array<string> = [
  'https://heyzine.com/flip-book/4db16f598c/page/2',
  'https://cdn.heyzine.com/flip-book/pdf/4db16f598c5a1f41c91c75d099f41ea4b2c3d4e5.pdf',
  'https://cdnm.heyzine.com/files/uploaded/4db16f598c5a1f41c91c75d099f41ea4.pdf',
  'https://cdnm.heyzine.com/flip-book/695b82b89c.html',
  'https://heyzine.com.evil.test/flip-book/4db16f598c.html',
  'https://evil.test/flip-book/4db16f598c.html',
  'https://evil.test/breakmag4.html',
  'https://biggertable.aflip.in/',
  'https://paigeweber.aflip.in/sisept25.html/extra',
  'https://aflip.in/breakmag4.html',
  'https://www.sacommuter.aflip.in/breakmag4.html',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://heyzine.com/flip-book/4db16f598c.html', 'https://heyzine.com/flip-book/4db16f598c'],
  [
    'https://heyzine.com/flip-book/4db16f598c.html?utm_source=newsletter',
    'https://heyzine.com/flip-book/4db16f598c',
  ],
  [
    'https://heyzine.com/flip-book/4db16f598c.html#comments',
    'https://heyzine.com/flip-book/4db16f598c',
  ],
  [
    'https://heyzine.com/flip-book/332f319f1d.html#?secret=RPscMMbaYl',
    'https://heyzine.com/flip-book/332f319f1d',
  ],
  [
    'https://heyzine.com/flip-book/4db16f598c.html#page/4',
    'https://heyzine.com/flip-book/4db16f598c#page/4',
  ],
  [
    'https://heyzine.com/flip-book/ThroughThePrism.html',
    'https://heyzine.com/flip-book/ThroughThePrism',
  ],
  ['https://cdn.heyzine.com/flip-book/695b82b89c.html', 'https://heyzine.com/flip-book/695b82b89c'],
  ['http://heyzine.com/flip-book/4db16f598c.html', 'https://heyzine.com/flip-book/4db16f598c'],
  ['https://paigeweber.aflip.in/sisept25.html', 'https://paigeweber.aflip.in/sisept25'],
  [
    'https://biggertable.aflip.in/4e86b7e3ab.html?utm_source=biggertable.blue&utm_medium=newsletter',
    'https://biggertable.aflip.in/4e86b7e3ab',
  ],
  ['http://sacommuter.aflip.in/breakmag4.html', 'http://sacommuter.aflip.in/breakmag4'],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  ['https://www.heyzine.com/flip-book/695b82b89c.html', 'https://heyzine.com/flip-book/695b82b89c'],
  ['https://heyzine.com/FLIP-BOOK/4db16f598c.html', 'https://heyzine.com/flip-book/4db16f598c'],
]

describe('heyzine', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(heyzine, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(heyzine.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(heyzine, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(heyzine, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(heyzine, [value, expected], true)
    })
  })
})
