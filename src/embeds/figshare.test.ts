import { describe, expect, it } from 'bun:test'
import type { PlayerCase, PlayerMainUrlCase } from '../platforms/cases.js'
import { expectMainUrl, expectRead } from '../platforms/cases.js'
import { figshare } from './figshare.js'

const playerCases: Array<PlayerCase> = [
  ['https://widgets.figshare.com/articles/21109066/embed', 'article', { id: '21109066' }],
  [
    'https://widgets.figshare.com/articles/21109066/embed?show_title=1',
    'article',
    { id: '21109066' },
  ],
  ['http://widgets.figshare.com/articles/21109066/embed', 'article', { id: '21109066' }],
  [
    'https://wl.figshare.com/articles/6205541/embed',
    'article',
    { scheme: 'https', host: 'wl.figshare.com', id: '6205541' },
  ],
  [
    'https://figshare.com/articles/21109066/embed',
    'article',
    { scheme: 'https', host: 'figshare.com', id: '21109066' },
  ],
  [
    'https://figshare.com/articles/journal_contribution/Mapping_Invisibility/4747015',
    'article',
    {
      scheme: 'https',
      host: 'figshare.com',
      type: 'journal_contribution',
      slug: 'Mapping_Invisibility',
      id: '4747015',
    },
  ],
  [
    'https://figshare.com/articles/_I_wasn_t_sure_it_was_normal_to_watch_it_/3382393',
    'article',
    {
      scheme: 'https',
      host: 'figshare.com',
      slug: '_I_wasn_t_sure_it_was_normal_to_watch_it_',
      id: '3382393',
    },
  ],
  [
    'https://figshare.com/articles/AutoDocish_Automated-ish_Dataset_Documentation/3759288/1',
    'article',
    {
      scheme: 'https',
      host: 'figshare.com',
      slug: 'AutoDocish_Automated-ish_Dataset_Documentation',
      id: '3759288',
      version: '1',
    },
  ],
  [
    'https://sussex.figshare.com/articles/thesis/The_legitimising_role_of_subjective_power_in_right-wing_motivated_collective_action/24083811/1',
    'article',
    {
      scheme: 'https',
      host: 'sussex.figshare.com',
      type: 'thesis',
      slug: 'The_legitimising_role_of_subjective_power_in_right-wing_motivated_collective_action',
      id: '24083811',
      version: '1',
    },
  ],
]

const edgePlayerCases: Array<PlayerCase> = [
  ['https://widgets.figshare.com/articles/21109066/embed/', 'article', { id: '21109066' }],
  ['https://widgets.figshare.com/ARTICLES/21109066/EMBED', 'article', { id: '21109066' }],
]

const refusedPlayerValues: Array<string> = [
  'https://widgets.figshare.com/x/articles/21109066/embed',
  'https://widgets.figshare.com/articles/21109066/embed/extra',
  'https://ndownloader.figshare.com/files/37451848',
  'https://figshare.com/articles/dataset/Mapping_Invisibility/abc',
  'https://evil.test/articles/21109066/embed',
]

const playerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://widgets.figshare.com/articles/21109066/embed?show_title=1',
    'https://widgets.figshare.com/articles/21109066/embed',
  ],
  [
    'https://wl.figshare.com/articles/6205541/embed',
    'https://widgets.figshare.com/articles/6205541/embed',
  ],
  [
    'http://widgets.figshare.com/articles/21109066/embed',
    'https://widgets.figshare.com/articles/21109066/embed',
  ],
  [
    'https://sussex.figshare.com/articles/thesis/The_legitimising_role_of_subjective_power_in_right-wing_motivated_collective_action/24083811',
    'https://widgets.figshare.com/articles/24083811/embed',
  ],
]

const edgePlayerMainUrlCases: Array<PlayerMainUrlCase> = [
  [
    'https://widgets.figshare.com/articles/21109066/embed/',
    'https://widgets.figshare.com/articles/21109066/embed',
  ],
  [
    'https://widgets.figshare.com/ARTICLES/21109066/EMBED',
    'https://widgets.figshare.com/articles/21109066/embed',
  ],
]

describe('figshare', () => {
  it.each(playerCases)('should read %s as the %s player', (value, key, params) => {
    expectRead(figshare, [value, key, params], false)
  })

  it.each(refusedPlayerValues)('should return undefined for %s', (value) => {
    expect(figshare.readUrl(value)).toBeUndefined()
  })

  it.each(playerMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(figshare, [value, expected], false)
  })

  describe('edge spellings', () => {
    it.each(edgePlayerCases)('should read %s as the %s player', (value, key, params) => {
      expectRead(figshare, [value, key, params], true)
    })

    it.each(edgePlayerMainUrlCases)('should write %s as its main URL', (value, expected) => {
      expectMainUrl(figshare, [value, expected], true)
    })
  })
})
