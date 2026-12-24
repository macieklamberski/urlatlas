import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { heyzine } from './heyzine.js'

const embedCases: Array<EmbedCase> = [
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
    { host: 'avon-rep.aflip.in', name: 'avon-campaign-14-brochure' },
  ],
  [
    'https://arcandtype.aflip.in/1f38c904b4.html',
    'flipbook',
    { scheme: 'https', host: 'arcandtype.aflip.in', name: '1f38c904b4' },
  ],
  [
    'https://draftcraft.hflip.co/IFFInity-January-2026',
    'flipbook',
    { host: 'draftcraft.hflip.co', name: 'IFFInity-January-2026' },
  ],
  [
    'https://mcneelmiami.hflip.co/e31020cf2b.html#page/10',
    'flipbook',
    { scheme: 'https', host: 'mcneelmiami.hflip.co', name: 'e31020cf2b', page: '10' },
  ],
  [
    'https://eccsleurolinkmagazine.aflip.in/eurolinkeccsl#?secret=ur5igZCLXs',
    'flipbook',
    { host: 'eccsleurolinkmagazine.aflip.in', name: 'eurolinkeccsl' },
  ],
]

const edgeEmbedCases: Array<EmbedCase> = [
  ['https://www.heyzine.com/flip-book/695b82b89c.html', 'flipbook', { name: '695b82b89c' }],
  ['https://heyzine.com/flip-book/4db16f598c.html/', 'flipbook', { name: '4db16f598c' }],
  ['https://heyzine.com/FLIP-BOOK/4db16f598c.html', 'flipbook', { name: '4db16f598c' }],
]

const refusedEmbedValues: Array<string> = [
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

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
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
  ['http://sacommuter.aflip.in/breakmag4.html', 'https://sacommuter.aflip.in/breakmag4'],
]

const edgeEmbedMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://www.heyzine.com/flip-book/695b82b89c.html', 'https://heyzine.com/flip-book/695b82b89c'],
  ['https://heyzine.com/FLIP-BOOK/4db16f598c.html', 'https://heyzine.com/flip-book/4db16f598c'],
]

const builtMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://mcneelmiami.hflip.co/e31020cf2b.html#page/10',
    'https://mcneelmiami.hflip.co/e31020cf2b#page/10',
  ],
  ['https://biggertable.aflip.in/4e86b7e3ab', 'https://biggertable.aflip.in/4e86b7e3ab'],
]

describe('heyzine', () => {
  it.each(embedCases)('should read %s as the %s embed', (value, key, params) => {
    expectRead(heyzine, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(heyzine.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(heyzine, [value, expected], false)
  })

  it('should write a book read on any host as the book on that host', () => {
    const value = 'https://books.example.com/breakmag4.html#page/3'
    const expected = 'https://books.example.com/breakmag4#page/3'

    expect(heyzine.getMainUrl(value, { isAnyHost: true })).toBe(expected)
  })

  it.each(builtMainUrlCases)('should build %s back from its values', (value, expected) => {
    const read = heyzine.readUrl(value)

    expect(read && heyzine.buildUrl(read.key, read.values)).toBe(expected)
  })

  it('should build a flipbook without its host', () => {
    expect(heyzine.buildUrl('flipbook', { name: 'breakmag4' })).toBe(
      'https://heyzine.com/flip-book/breakmag4',
    )
  })

  describe('edge spellings', () => {
    it.each(edgeEmbedCases)('should read %s as the %s embed', (value, key, params) => {
      expectRead(heyzine, [value, key, params], true)
    })

    it.each(edgeEmbedMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(heyzine, [value, expected], true)
    })
  })
})
