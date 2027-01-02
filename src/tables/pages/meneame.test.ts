import { describe, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { meneame } from './meneame.js'

const pageCases: Array<PageCase> = [
  [
    'https://www.meneame.net/m/tecnologia',
    'community',
    { community: 'tecnologia', scheme: 'https' },
  ],
  [
    'https://www.meneame.net/m/tecnologia/top_comments',
    'community',
    { community: 'tecnologia', scheme: 'https' },
  ],
  [
    'https://www.meneame.net/m/tecnologia/subs',
    'community',
    { community: 'tecnologia', scheme: 'https' },
  ],
  [
    'https://www.meneame.net/m/tecnologia/descubren-nueva-especie',
    'story',
    { community: 'tecnologia', story: 'descubren-nueva-especie', scheme: 'https' },
  ],
  [
    'https://www.meneame.net/story/descubren-nueva-especie',
    'story',
    { story: 'descubren-nueva-especie', scheme: 'https' },
  ],
  [
    'https://www.meneame.net/story/descubren-nueva-especie/c038',
    'story',
    { story: 'descubren-nueva-especie', scheme: 'https' },
  ],
  ['https://www.meneame.net/queue', 'home', { scheme: 'https' }],
  ['https://www.meneame.net/', 'home', { scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://meneame.net/m/tecnologia', 'community', { community: 'tecnologia', scheme: 'https' }],
  [
    'https://www.meneame.net/M/tecnologia',
    'community',
    { community: 'tecnologia', scheme: 'https' },
  ],
]

describe('meneame', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(meneame, [value, key, params], false)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(meneame, [value, key, params], true)
    })
  })
})
