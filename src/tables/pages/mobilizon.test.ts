import { describe, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { mobilizon } from './mobilizon.js'

const pageCases: Array<PageCase> = [
  [
    'https://mobilizon.fr/@framasoft',
    'group',
    { group: 'framasoft', scheme: 'https', host: 'mobilizon.fr' },
  ],
  [
    'https://mobilizon.fr/@framasoft/events',
    'group',
    { group: 'framasoft', scheme: 'https', host: 'mobilizon.fr' },
  ],
  ['https://mobilizon.fr/search', 'instance', { scheme: 'https', host: 'mobilizon.fr' }],
  ['https://mobilizon.fr/', 'instance', { scheme: 'https', host: 'mobilizon.fr' }],
  [
    'http://mobilizon.fr/@framasoft',
    'group',
    { group: 'framasoft', scheme: 'http', host: 'mobilizon.fr' },
  ],
]

describe('mobilizon', () => {
  it.each(pageCases)('should read %s as the %s page under its origin', (value, key, params) => {
    expectRead(mobilizon, [value, key, params], false, { base: [] })
  })
})
