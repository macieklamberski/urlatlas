import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { rutube } from './rutube.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://rutube.ru/play/embed/73502f04b326cc20937a65e122a88cf8',
    'video',
    { id: '73502f04b326cc20937a65e122a88cf8' },
  ],
  ['https://rutube.ru/play/embed/16879846', 'video', { id: '16879846' }],
  [
    'https://rutube.ru/play/embed/c91d5d8847c7c5391a090fff38c86f34?t=300',
    'video',
    { id: 'c91d5d8847c7c5391a090fff38c86f34', t: '300' },
  ],
  [
    'https://rutube.ru/play/embed/c91d5d8847c7c5391a090fff38c86f34?stopTime=600',
    'video',
    { id: 'c91d5d8847c7c5391a090fff38c86f34', stopTime: '600' },
  ],
  [
    'https://rutube.ru/play/embed/08fa24c07c55aa24504f0ac93f7c2d01?p=KKiFZe0ka-lmMTIbZyvWig',
    'video',
    { id: '08fa24c07c55aa24504f0ac93f7c2d01', p: 'KKiFZe0ka-lmMTIbZyvWig' },
  ],
  [
    'https://rutube.ru/play/embed/private/06292328a74e4db33e2214711f40d5b4',
    'video',
    { id: '06292328a74e4db33e2214711f40d5b4' },
  ],
  [
    'https://rutube.ru/video/embed/1f166e1227ab75d3a14890d5c5bf5e7a',
    'video',
    { id: '1f166e1227ab75d3a14890d5c5bf5e7a' },
  ],
  [
    'https://rutube.ru/embed/d20ce0106791ec8e1075cc5c0ad08e23',
    'video',
    { id: 'd20ce0106791ec8e1075cc5c0ad08e23' },
  ],
  [
    'https://rutube.ru/pl/?pl_video=73502f04b326cc20937a65e122a88cf8',
    'video',
    { id: '73502f04b326cc20937a65e122a88cf8' },
  ],
  [
    'https://rutube.ru/video/73502f04b326cc20937a65e122a88cf8/',
    'video',
    { id: '73502f04b326cc20937a65e122a88cf8' },
  ],
  [
    'https://rutube.ru/video/private/08fa24c07c55aa24504f0ac93f7c2d01/?p=KKiFZe0ka-lmMTIbZyvWig',
    'video',
    { id: '08fa24c07c55aa24504f0ac93f7c2d01', p: 'KKiFZe0ka-lmMTIbZyvWig' },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  [
    'https://rutube.ru/play/embed/4de835c12cc80d698d5c250b0ea906de/',
    'video',
    { id: '4de835c12cc80d698d5c250b0ea906de' },
  ],
  [
    'https://rutube.ru/PLAY/EMBED/73502f04b326cc20937a65e122a88cf8',
    'video',
    { id: '73502f04b326cc20937a65e122a88cf8' },
  ],
  [
    'https://www.rutube.ru/play/embed/73502f04b326cc20937a65e122a88cf8',
    'video',
    { id: '73502f04b326cc20937a65e122a88cf8' },
  ],
  [
    'https://rutube.ru/play/embed/private/08fa24c07c55aa24504f0ac93f7c2d01/?p=KKiFZe0ka-lmMTIbZyvWig',
    'video',
    { id: '08fa24c07c55aa24504f0ac93f7c2d01', p: 'KKiFZe0ka-lmMTIbZyvWig' },
  ],
  [
    'https://rutube.ru/pl?pl_video=73502f04b326cc20937a65e122a88cf8',
    'video',
    { id: '73502f04b326cc20937a65e122a88cf8' },
  ],
  [
    'https://rutube.ru/video/73502f04b326cc20937a65e122a88cf8',
    'video',
    { id: '73502f04b326cc20937a65e122a88cf8' },
  ],
]

const refusedPlayerValues: Array<string> = [
  'https://rutube.ru/play/embed/x73502f04b326cc20937a65e122a88cf8',
  'https://rutube.ru/play/embed/73502f04b326cc20937a65e122a88cf8x',
  'https://rutube.ru/play/embed/73502f04b326cc20937a65e122a88cf8%3f',
  'https://rutube.ru/play/embed/c91d5d8847c7c5391a090fff38c86f34/options/',
  'https://rutube.ru/api/play/embed/c91d5d8847c7c5391a090fff38c86f34/',
  'https://rutube.ru/api/pl/?pl_video=20a54e4a6f61441d808db45f823a7809',
  'https://rutube.ru/pl/?pl_id=1234&pl_type=user',
  'http://video.rutube.ru/2d0970f507fe8ecf63c5e570a2ddc74a',
  'https://evil.test/play/embed/c91d5d8847c7c5391a090fff38c86f34/',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://rutube.ru/play/embed/c91d5d8847c7c5391a090fff38c86f34?skinColor=e53935&utm_source=feed',
    'https://rutube.ru/play/embed/c91d5d8847c7c5391a090fff38c86f34',
  ],
  [
    'https://rutube.ru/play/embed/c91d5d8847c7c5391a090fff38c86f34?t=300&stopTime=600',
    'https://rutube.ru/play/embed/c91d5d8847c7c5391a090fff38c86f34?t=300&stopTime=600',
  ],
  ['http://rutube.ru/video/embed/6613820', 'https://rutube.ru/play/embed/6613820'],
  [
    'https://rutube.ru/play/embed/private/06292328a74e4db33e2214711f40d5b4?skinColor=00ff7a',
    'https://rutube.ru/play/embed/06292328a74e4db33e2214711f40d5b4',
  ],
  [
    'https://rutube.ru/pl/?pl_id&pl_type&pl_video=20a54e4a6f61441d808db45f823a7809',
    'https://rutube.ru/play/embed/20a54e4a6f61441d808db45f823a7809',
  ],
  [
    'https://rutube.ru/video/private/08fa24c07c55aa24504f0ac93f7c2d01/?p=KKiFZe0ka-lmMTIbZyvWig',
    'https://rutube.ru/play/embed/08fa24c07c55aa24504f0ac93f7c2d01?p=KKiFZe0ka-lmMTIbZyvWig',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://rutube.ru/play/embed/private/08fa24c07c55aa24504f0ac93f7c2d01/?p=KKiFZe0ka-lmMTIbZyvWig',
    'https://rutube.ru/play/embed/08fa24c07c55aa24504f0ac93f7c2d01?p=KKiFZe0ka-lmMTIbZyvWig',
  ],
  [
    'https://rutube.ru/PLAY/EMBED/73502f04b326cc20937a65e122a88cf8',
    'https://rutube.ru/play/embed/73502f04b326cc20937a65e122a88cf8',
  ],
]

describe('rutube', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(rutube, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(rutube.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(rutube, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(rutube, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(rutube, [value, expected], true)
    })
  })
})
