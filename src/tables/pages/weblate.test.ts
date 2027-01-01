import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { weblate } from './weblate.js'

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://example.com/translate/garden/website/fr/',
    'https://example.com/projects/garden/website/fr/',
  ],
  ['https://example.com/languages/fr/garden/', 'https://example.com/projects/garden/-/fr/'],
]

const pageCases: Array<PageCase> = [
  [
    'https://example.com/languages/fr/',
    'language',
    { language: 'fr', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/changes/browse/-/-/fr/',
    'language',
    { language: 'fr', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/search/-/-/fr/',
    'language',
    { language: 'fr', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/checks/-/-/-/fr/',
    'language',
    { check: '-', language: 'fr', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/checks/same/-/-/fr/',
    'language',
    { check: 'same', language: 'fr', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/checks/-/garden/-/fr/',
    'project-language',
    { check: '-', project: 'garden', language: 'fr', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/checks/-/garden/',
    'project',
    { check: '-', project: 'garden', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/widgets/garden/',
    'project',
    { project: 'garden', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/checks/-/garden/website/fr/',
    'component',
    {
      check: '-',
      project: 'garden',
      component: ['website', 'fr'],
      scheme: 'https',
      host: 'example.com',
    },
  ],
  [
    'https://example.com/matrix/garden/website/',
    'component',
    { project: 'garden', component: ['website'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/screenshots/garden/website/',
    'component',
    { project: 'garden', component: ['website'], scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/checks/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/checks/same/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/browse/-/-/fr/', 'home', { scheme: 'https', host: 'example.com' }],
  [
    'https://example.com/exports/rss/language/fr/',
    'language',
    { language: 'fr', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/exports/rss/-/-/fr/',
    'language',
    { language: 'fr', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/projects/garden/-/fr/',
    'project-language',
    { project: 'garden', language: 'fr', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/languages/fr/garden/',
    'project-language',
    { language: 'fr', project: 'garden', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/engage/garden/-/fr/',
    'project-language',
    { project: 'garden', language: 'fr', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/translate/garden/-/fr/',
    'project-language',
    { project: 'garden', language: 'fr', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/browse/garden/-/fr/',
    'project-language',
    { project: 'garden', language: 'fr', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/zen/garden/-/fr/',
    'project-language',
    { project: 'garden', language: 'fr', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/search/garden/-/fr/',
    'project-language',
    { project: 'garden', language: 'fr', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/changes/browse/garden/-/fr/',
    'project-language',
    { project: 'garden', language: 'fr', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/exports/rss/garden/-/fr/',
    'project-language',
    { project: 'garden', language: 'fr', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/projects/garden/',
    'project',
    { project: 'garden', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/engage/garden/',
    'project',
    { project: 'garden', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/translate/garden/',
    'project',
    { project: 'garden', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/browse/garden/',
    'project',
    { project: 'garden', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/zen/garden/',
    'project',
    { project: 'garden', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/search/garden/',
    'project',
    { project: 'garden', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/changes/browse/garden/',
    'project',
    { project: 'garden', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/exports/rss/garden/',
    'project',
    { project: 'garden', scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/projects/garden/website/',
    'component',
    { project: 'garden', component: ['website'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/engage/garden/website/fr/',
    'component',
    { project: 'garden', component: ['website', 'fr'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/translate/garden/website/fr/',
    'component',
    { project: 'garden', component: ['website', 'fr'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/browse/garden/website/fr/',
    'component',
    { project: 'garden', component: ['website', 'fr'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/zen/garden/website/fr/',
    'component',
    { project: 'garden', component: ['website', 'fr'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/search/garden/website/fr/',
    'component',
    { project: 'garden', component: ['website', 'fr'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/changes/browse/garden/website/fr/',
    'component',
    { project: 'garden', component: ['website', 'fr'], scheme: 'https', host: 'example.com' },
  ],
  [
    'https://example.com/exports/rss/garden/website/fr/',
    'component',
    { project: 'garden', component: ['website', 'fr'], scheme: 'https', host: 'example.com' },
  ],
  ['https://example.com/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/projects/', 'home', { scheme: 'https', host: 'example.com' }],
  ['https://example.com/changes/3555143/', 'home', { scheme: 'https', host: 'example.com' }],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://example.com/projects/garden',
    'project',
    { project: 'garden', scheme: 'https', host: 'example.com' },
  ],
]

describe('weblate', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    const options = { isAnyHost: true }

    expectRead(weblate, [value, key, params], false, options)
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      const options = { isAnyHost: true }

      expectRead(weblate, [value, key, params], true, options)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    const options = { isAnyHost: true }

    expect(weblate.getMainUrl(value, options)).toBe(expected)
  })
})
