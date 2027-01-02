import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { savane } from './savane.js'

const pageCases: Array<PageCase> = [
  [
    'https://savannah.gnu.org/projects/texinfo',
    'project',
    { host: 'savannah.gnu.org', project: 'texinfo' },
  ],
  [
    'https://savannah.gnu.org/p/texinfo',
    'project',
    { host: 'savannah.gnu.org', project: 'texinfo' },
  ],
  [
    'https://savannah.gnu.org/git/?group=texinfo',
    'project',
    { host: 'savannah.gnu.org', tool: 'git', project: 'texinfo' },
  ],
  [
    'https://savannah.gnu.org/project/memberlist.php?group=texinfo',
    'project',
    { host: 'savannah.gnu.org', tool: 'project', script: 'memberlist.php', project: 'texinfo' },
  ],
  [
    'https://savannah.gnu.org/news/atom.php?group=texinfo',
    'project',
    { host: 'savannah.gnu.org', tool: 'news', script: 'atom.php', project: 'texinfo' },
  ],
  [
    'https://savannah.gnu.org/news/?group_id=1548',
    'project',
    { host: 'savannah.gnu.org', projectId: '1548' },
  ],
  [
    'https://savannah.gnu.org/news/atom.php?group_id=1548',
    'project',
    { host: 'savannah.gnu.org', projectId: '1548' },
  ],
  [
    'https://savannah.nongnu.org/projects/avrdude',
    'project',
    { host: 'savannah.nongnu.org', project: 'avrdude' },
  ],
  [
    'https://puszcza.gnu.org.ua/projects/direvent',
    'project',
    { host: 'puszcza.gnu.org.ua', project: 'direvent' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://savannah.gnu.org/projects/texinfo/',
    'project',
    { host: 'savannah.gnu.org', project: 'texinfo' },
  ],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  ['https://savannah.gnu.org/p/texinfo', 'https://savannah.gnu.org/projects/texinfo'],
  ['https://savannah.gnu.org/git/?group=texinfo', 'https://savannah.gnu.org/projects/texinfo'],
  [
    'https://savannah.gnu.org/news/atom.php?group=texinfo',
    'https://savannah.gnu.org/projects/texinfo',
  ],
  [
    'https://savannah.gnu.org/news/atom.php?group_id=1548',
    'https://savannah.gnu.org/news/?group_id=1548',
  ],
  [
    'https://savannah.nongnu.org/news/atom.php?group=LwIP',
    'https://savannah.nongnu.org/projects/lwip',
  ],
]

describe('savane', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(savane, [value, key, params], false)
  })

  it('should return undefined for a bug', () => {
    const value = 'https://savannah.gnu.org/bugs/?func=detailitem&item_id=64722'

    expect(savane.readUrl(value)).toBeUndefined()
  })

  it('should return undefined for a user', () => {
    const value = 'https://savannah.gnu.org/users/karl'

    expect(savane.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(savane, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(savane.getMainUrl(value)).toBe(expected)
  })
})
