import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { dblp } from './dblp.js'

const pageCases: Array<PageCase> = [
  ['https://dblp.org/rec/conf/igarss/HuTJZY23', 'venue', { type: 'conf', venue: 'igarss' }],
  [
    'https://dblp.org/rec/journals/csur/McCanneBKACHMRRSSTWW99',
    'venue',
    { type: 'journals', venue: 'csur' },
  ],
  ['https://dblp.org/db/conf/rss/', 'venue', { type: 'conf', venue: 'rss' }],
  ['https://dblp.org/db/conf/igarss/igarss2023.html', 'venue', { type: 'conf', venue: 'igarss' }],
  ['https://dblp.org/streams/conf/igarss', 'venue', { type: 'conf', venue: 'igarss' }],
  ['https://dblp.org/pid/10/3248.html', 'person', { group: '10', personId: '3248' }],
  [
    'https://dblp.org/pid/10/3248',
    'person',
    { host: 'dblp.org', group: '10', personId: '3248', scheme: 'https' },
  ],
  [
    'https://dblp.org/pid/10/3248.xml',
    'person',
    { host: 'dblp.org', group: '10', personId: '3248', scheme: 'https' },
  ],
  [
    'https://dblp.org/pid/10/3248.bib',
    'person',
    { host: 'dblp.org', group: '10', personId: '3248', scheme: 'https' },
  ],
  [
    'https://dblp.org/pid/10/3248.ttl',
    'person',
    { host: 'dblp.org', group: '10', personId: '3248', scheme: 'https' },
  ],
  ['https://dblp.org/db/series/lncs/index.html', 'home', {}],
  ['https://dblp.org/db/conf/index.html', 'home', {}],
  ['https://dblp.org/Rec/Conf/igarss/HuTJZY23', 'home', {}],
  ['https://dblp.org/DB/Conf/igarss/index.html', 'home', {}],
  ['https://dblp.org/', 'home', {}],
  [
    'https://dblp.uni-trier.de/pid/10/3248.html',
    'person',
    { host: 'dblp.uni-trier.de', group: '10', personId: '3248', scheme: 'https' },
  ],
  [
    'https://dblp.uni-trier.de/pid/10/3248',
    'person',
    { host: 'dblp.uni-trier.de', group: '10', personId: '3248', scheme: 'https' },
  ],
  [
    'https://dblp.uni-trier.de/db/conf/igarss/',
    'venue',
    { host: 'dblp.uni-trier.de', type: 'conf', venue: 'igarss', scheme: 'https' },
  ],
  [
    'https://dblp.uni-trier.de/rec/conf/igarss/HuTJZY23',
    'venue',
    { host: 'dblp.uni-trier.de', type: 'conf', venue: 'igarss', scheme: 'https' },
  ],
  [
    'https://dblp.uni-trier.de/streams/conf/igarss',
    'venue',
    { host: 'dblp.uni-trier.de', type: 'conf', venue: 'igarss', scheme: 'https' },
  ],
  ['https://dblp.uni-trier.de/', 'home', { host: 'dblp.uni-trier.de', scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://www.dblp.org/pid/10/3248.html', 'person', { group: '10', personId: '3248' }],
]

const refusedPageValues: Array<string> = ['https://example.com/rec/conf/igarss/HuTJZY23']

describe('dblp', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(dblp, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(dblp.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(dblp, [value, key, params], true)
    })
  })
})
