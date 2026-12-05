import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { internetArchive } from './internetArchive.js'

const playerCases: Array<PlayerCase> = [
  ['https://archive.org/embed/markofzorro-1920', 'item', { id: 'markofzorro-1920' }],
  [
    'https://archive.org/embed/commute?start=60&end=90',
    'item',
    { id: 'commute', start: '60', end: '90' },
  ],
  [
    'https://archive.org/embed/7meNiebo/7n199_Psycholog_na_temat_gender.mp3',
    'item',
    { id: '7meNiebo', file: ['7n199_Psycholog_na_temat_gender.mp3'] },
  ],
  [
    'https://archive.org/details/TeleElxVidaSana/2011/Mes01/11.04.12.VidaSana.flv',
    'item',
    { id: 'TeleElxVidaSana', file: ['2011', 'Mes01', '11.04.12.VidaSana.flv'] },
  ],
  ['https://archive.org/details/markofzorro-1920', 'item', { id: 'markofzorro-1920' }],
  [
    'https://archive.org/stream/hoursofdevotionb00neudrich',
    'item',
    { id: 'hoursofdevotionb00neudrich' },
  ],
  [
    'https://archive.org/stream/westandunitedand006948mbp/westandunitedand006948mbp',
    'item',
    { id: 'westandunitedand006948mbp', file: ['westandunitedand006948mbp'] },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://www.archive.org/embed/markofzorro-1920', 'item', { id: 'markofzorro-1920' }],
  ['https://archive.org/EMBED/markofzorro-1920', 'item', { id: 'markofzorro-1920' }],
  ['https://archive.org//embed/markofzorro-1920', 'item', { id: 'markofzorro-1920' }],
  ['https://archive.org/embed/markofzorro-1920/', 'item', { id: 'markofzorro-1920' }],
]

const refusedPlayerValues: Array<string> = [
  'https://archive.org/embed/some_album&playlist=1',
  'https://archive.org/embed/making-usb-accessible-teardown-2019&poster=https://archive.org/download/making-usb-accessible-teardown-2019/making-usb-accessible-teardown-2019.thumbs/making-usb-accessible-teardown-2019_000001.jpg',
  'https://archive.org/details/@alexyz',
  'https://archive.org/download/7meNiebo/7n199_Psycholog_na_temat_gender.mp3',
  'https://archive.org/about',
  'https://evil.test/details/tkl-1-06-v-2/TKL1-00_v2.mp3',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://archive.org/details/CmmonsBaby2011-now/cmmonsbaby070.mp3',
    'https://archive.org/embed/CmmonsBaby2011-now/cmmonsbaby070.mp3',
  ],
  [
    'https://archive.org/embed/some_album?playlist=1&autoplay=1&utm_source=news',
    'https://archive.org/embed/some_album?playlist=1',
  ],
  [
    'https://archive.org/stream/hoursofdevotionb00neudrich?ui=embed',
    'https://archive.org/embed/hoursofdevotionb00neudrich',
  ],
  [
    'https://archive.org/stream/westandunitedand006948mbp/westandunitedand006948mbp',
    'https://archive.org/embed/westandunitedand006948mbp',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'http://www.archive.org/Details/markofzorro-1920/',
    'https://archive.org/embed/markofzorro-1920',
  ],
]

describe('internetArchive', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(internetArchive, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(internetArchive.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(internetArchive, [value, expected], false)
  })

  it('should build the player of a file inside an item', () => {
    const value = {
      id: '7meNiebo',
      file: ['7n199_Psycholog_na_temat_gender.mp3'],
    }
    const expected = 'https://archive.org/embed/7meNiebo/7n199_Psycholog_na_temat_gender.mp3'

    expect(internetArchive.buildUrl('item', value)).toBe(expected)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(internetArchive, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(internetArchive, [value, expected], true)
    })
  })
})
