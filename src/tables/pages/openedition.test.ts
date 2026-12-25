import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { openedition } from './openedition.js'

const pageCases: Array<PageCase> = [
  [
    'https://journals.openedition.org/example/',
    'journal',
    { host: 'journals.openedition.org', journal: 'example', scheme: 'https' },
  ],
  [
    'https://journals.openedition.org/example',
    'journal',
    { host: 'journals.openedition.org', journal: 'example', scheme: 'https' },
  ],
  [
    'https://journals.openedition.org/example/1234',
    'journal',
    { host: 'journals.openedition.org', journal: 'example', scheme: 'https' },
  ],
  [
    'https://journals.openedition.org/example/?page=backend',
    'journal',
    { host: 'journals.openedition.org', journal: 'example', scheme: 'https' },
  ],
  [
    'https://journals.openedition.org/example-journal/',
    'journal',
    { host: 'journals.openedition.org', journal: 'example-journal', scheme: 'https' },
  ],
  [
    'https://journals.openedition.org/1234/',
    'journal',
    { host: 'journals.openedition.org', journal: '1234', scheme: 'https' },
  ],
  [
    'http://journals.openedition.org/example/',
    'journal',
    { host: 'journals.openedition.org', journal: 'example', scheme: 'http' },
  ],
]

const refusedPageValues: Array<string> = [
  'https://journals.openedition.org/',
  'https://journals.openedition.org/?page=backend&format=rssarticles',
  'https://journals.openedition.org/feed.php',
  'https://www.journals.openedition.org/example/',
  'https://books.openedition.org/example/',
  'https://example.com/example/',
]

describe('openedition', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(openedition, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(openedition.readUrl(value)).toBeUndefined()
  })
})
