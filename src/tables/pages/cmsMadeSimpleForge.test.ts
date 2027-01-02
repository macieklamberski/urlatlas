import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectSchemeRead } from '../../platforms/cases.js'
import { cmsMadeSimpleForge } from './cmsMadeSimpleForge.js'

const pageCases: Array<PageCase> = [
  ['http://dev.cmsmadesimple.org/', 'home', {}],
  ['http://dev.cmsmadesimple.org/projects/youtubeplayer', 'project', { project: 'youtubeplayer' }],
  [
    'http://dev.cmsmadesimple.org/projects/youtubeplayer.rss',
    'project',
    { project: 'youtubeplayer' },
  ],
  ['http://dev.cmsmadesimple.org/project/latest_files', 'latest-files', {}],
  ['http://dev.cmsmadesimple.org/project/latest_files.rss', 'latest-files', {}],
  ['http://dev.cmsmadesimple.org/project/latest_registrations', 'latest-projects', {}],
  ['http://dev.cmsmadesimple.org/project/latest_registrations.rss', 'latest-projects', {}],
]

const edgePageCases: Array<PageCase> = [
  ['http://dev.cmsmadesimple.org/projects/youtubeplayer/', 'project', { project: 'youtubeplayer' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'http://dev.cmsmadesimple.org/projects/youtubeplayer.rss',
    'http://dev.cmsmadesimple.org/projects/youtubeplayer',
  ],
  [
    'http://dev.cmsmadesimple.org/project/latest_files.rss',
    'http://dev.cmsmadesimple.org/project/latest_files',
  ],
]

describe('cmsMadeSimpleForge', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectSchemeRead(cmsMadeSimpleForge, [value, key, params], false)
  })

  it('should return undefined for the files of a project by its number', () => {
    const value = 'http://dev.cmsmadesimple.org/project/files/834'

    expect(cmsMadeSimpleForge.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectSchemeRead(cmsMadeSimpleForge, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(cmsMadeSimpleForge.getMainUrl(value)).toBe(expected)
  })
})
