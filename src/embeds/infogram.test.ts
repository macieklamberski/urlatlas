import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { infogram } from './infogram.js'

const playerCases: Array<PlayerCase> = [
  [
    'https://e.infogram.com/_/xCt9tZZlJeRza5h27e5F?src=embed',
    'chart',
    { id: 'xCt9tZZlJeRza5h27e5F' },
  ],
  ['https://e.infogram.com/_/xCt9tZZlJeRza5h27e5F', 'chart', { id: 'xCt9tZZlJeRza5h27e5F' }],
  [
    'https://e.infogram.com/7c55cc6b-d3b6-4786-b60b-2507efdcf403?src=embed',
    'chart',
    { id: '7c55cc6b-d3b6-4786-b60b-2507efdcf403' },
  ],
  [
    'https://e.infogram.com/1pzgr95gw37zqwu295dvlwz9q1c11rrl9kz?src=embed&live',
    'chart',
    { id: '1pzgr95gw37zqwu295dvlwz9q1c11rrl9kz' },
  ],
  ['https://e.infogr.am/lobby_w_ue-168048?src=embed', 'chart', { id: 'lobby_w_ue-168048' }],
  ['https://infogr.am/89c927075b35-2930', 'chart', { id: '89c927075b35-2930' }],
]

const refusedPlayerValues: Array<string> = [
  'https://e.infogram.com/',
  'https://e.infogram.com/js/dist/embed.js',
  'https://e.infogram.com/_/xCt9tZZlJeRza5h27e5F/extra?src=embed',
  'https://e.infogram.com/x/_/xCt9tZZlJeRza5h27e5F?src=embed',
  'https://infogram.com/_/xCt9tZZlJeRza5h27e5F',
  'https://evil.test/_/xCt9tZZlJeRza5h27e5F?src=embed',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://e.infogram.com/_/xCt9tZZlJeRza5h27e5F?src=embed&embed_type=responsive_iframe',
    'https://e.infogram.com/_/xCt9tZZlJeRza5h27e5F?src=embed',
  ],
  [
    'https://e.infogram.com/_/xCt9tZZlJeRza5h27e5F',
    'https://e.infogram.com/_/xCt9tZZlJeRza5h27e5F?src=embed',
  ],
  [
    'https://e.infogram.com/1pzgr95gw37zqwu295dvlwz9q1c11rrl9kz?src=embed&live',
    'https://e.infogram.com/1pzgr95gw37zqwu295dvlwz9q1c11rrl9kz?src=embed&live',
  ],
  [
    'https://e.infogram.com/7c55cc6b-d3b6-4786-b60b-2507efdcf403?src=embed&embed_type=responsive_iframe&utm_source=newsletter',
    'https://e.infogram.com/7c55cc6b-d3b6-4786-b60b-2507efdcf403?src=embed',
  ],
  [
    'https://e.infogr.am/lobby_w_ue-168048?src=embed',
    'https://e.infogram.com/lobby_w_ue-168048?src=embed',
  ],
  ['https://infogr.am/89c927075b35-2930', 'https://e.infogram.com/89c927075b35-2930?src=embed'],
  ['http://e.infogr.am/galaxy_s6_memoria', 'https://e.infogram.com/galaxy_s6_memoria?src=embed'],
]

describe('infogram', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(infogram, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(infogram.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(infogram, [value, expected], false)
  })
})
