import { describe, expect, it } from 'bun:test'
import { findHiddenRows } from 'urlmason'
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
  [
    'https://archive.org/embed/hand_that_rocks_librivox&playlist=1',
    'item',
    { id: 'hand_that_rocks_librivox', playlist: '1' },
  ],
  [
    'https://archive.org/embed/cmmonsbaby090_alternate&playlist=1&list_height=150',
    'item',
    { id: 'cmmonsbaby090_alternate', playlist: '1', list_height: '150' },
  ],
  [
    'https://archive.org/embed/some_album&playlist=1&autoplay=1',
    'item',
    { id: 'some_album', playlist: '1', settings: 'autoplay=1' },
  ],
  [
    'https://archive.org/embed/some_album&autoplay=1',
    'item',
    { id: 'some_album', settings: 'autoplay=1' },
  ],
  [
    'https://archive.org/embed/making-usb-accessible-teardown-2019&poster=https://archive.org/download/making-usb-accessible-teardown-2019/making-usb-accessible-teardown-2019.thumbs/making-usb-accessible-teardown-2019_000001.jpg',
    'item',
    {
      id: 'making-usb-accessible-teardown-2019',
      settings:
        'poster=https://archive.org/download/making-usb-accessible-teardown-2019/making-usb-accessible-teardown-2019.thumbs/making-usb-accessible-teardown-2019_000001.jpg',
    },
  ],
  [
    'https://archive.org/audio/xspf_player.swf?playlist_url=http%3A%2F%2Fwww.archive.org%2Faudio%2Fxspf-maker.php%3Fidentifier%3DWeezyAndTheSwish',
    'item',
    { id: 'WeezyAndTheSwish' },
  ],
  [
    'https://archive.org/flow/FlowPlayerLight.swf?config=%7BplayList%3A%5B%7Burl%3A%27http%3A%2F%2Fwww.archive.org%2Fdownload%2Fmarkofzorro-1920%2Fmarkofzorro.flv%27%7D%5D%7D',
    'item',
    { id: 'markofzorro-1920', flowFile: 'markofzorro.flv' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://www.archive.org/embed/markofzorro-1920', 'item', { id: 'markofzorro-1920' }],
  ['https://archive.org/EMBED/markofzorro-1920', 'item', { id: 'markofzorro-1920' }],
  ['https://archive.org//embed/markofzorro-1920', 'item', { id: 'markofzorro-1920' }],
  ['https://archive.org/embed/markofzorro-1920/', 'item', { id: 'markofzorro-1920' }],
]

const refusedPlayerValues: Array<string> = [
  'https://archive.org/details/@alexyz',
  'https://archive.org/download/7meNiebo/7n199_Psycholog_na_temat_gender.mp3',
  'https://archive.org/about',
  'https://evil.test/details/tkl-1-06-v-2/TKL1-00_v2.mp3',
  'https://archive.org/audio/xspf_player.swf?playlist_url=http%3A%2F%2Fevil.test%2Faudio%2Fxspf-maker.php%3Fidentifier%3DWeezyAndTheSwish',
  'https://archive.org/audio/xspf_player.swf?playlist_url=http%3A%2F%2Fwww.archive.org%2Faudio%2Fxspf-maker.php',
  'https://archive.org/flow/FlowPlayerLight.swf?config=%7BplayList%3A%5B%7Burl%3A%27http%3A%2F%2Ftrailers.labutaca.net%2Fplanet-51-clip-4.flv%27%7D%5D%7D',
  'https://archive.org/flow/FlowPlayerLight.swf',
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
  [
    'https://archive.org/embed/cmmonsbaby090_alternate&playlist=1&list_height=150&autoplay=1',
    'https://archive.org/embed/cmmonsbaby090_alternate?playlist=1&list_height=150',
  ],
  [
    'https://archive.org/embed/some_album&playlist=1&autoplay=1',
    'https://archive.org/embed/some_album?playlist=1',
  ],
  [
    'https://archive.org/embed/making-usb-accessible-teardown-2019&poster=https://archive.org/download/making-usb-accessible-teardown-2019/making-usb-accessible-teardown-2019.thumbs/making-usb-accessible-teardown-2019_000001.jpg',
    'https://archive.org/embed/making-usb-accessible-teardown-2019',
  ],
  [
    'http://archive.org/embed/hand_that_rocks_librivox&playlist=1',
    'https://archive.org/embed/hand_that_rocks_librivox?playlist=1',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'http://www.archive.org/Details/markofzorro-1920/',
    'https://archive.org/embed/markofzorro-1920',
  ],
  [
    'http://www.archive.org/audio/xspf_player.swf?autoload=true&playlist_url=http%3A%2F%2Fwww.archive.org%2Faudio%2Fxspf-maker.php%3Fidentifier%3DWeezyAndTheSwish%26playlist%3Dhttp%253A%252F%252Fwww.archive.org%252Fdownload%252FWeezyAndTheSwish%252Fformat%253DVBR%2BM3U',
    'https://archive.org/embed/WeezyAndTheSwish',
  ],
  [
    'http://www.archive.org/flow/FlowPlayerLight.swf?config=%7BplayList%3A%5B%7Burl%3A%27http%3A%2F%2Fwww.archive.org%2Fdownload%2Fmarkofzorro-1920%2Fmarkofzorro.flv%27%7D%5D%7D',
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

  it('should hide no row behind a check refusal', () => {
    expect(findHiddenRows(internetArchive)).toEqual([])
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
