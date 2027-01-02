import { describe, expect, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { copernicus } from './copernicus.js'

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://acp.copernicus.org/preprints/14/32667/2014/acpd-14-32667-2014-rss2_0.xml',
    'https://acp.copernicus.org/preprints/14/32667/2014/',
  ],
  [
    'https://egusphere.copernicus.org/preprints/2022/egusphere-2022-1/egusphere-2022-1-rss2_0.xml',
    'https://egusphere.copernicus.org/preprints/2022/egusphere-2022-1/',
  ],
  [
    'https://acp.copernicus.org/preprints/acp-2015-1016/acp-2015-1016-rss2_0.xml',
    'https://acp.copernicus.org/preprints/acp-2015-1016/',
  ],
  [
    'https://egusphere.copernicus.org/preprints/egusphere-2022-1/egusphere-2022-1.pdf',
    'https://egusphere.copernicus.org/preprints/egusphere-2022-1/',
  ],
]

const pageCases: Array<PageCase> = [
  ['https://acp.copernicus.org/', 'journal', { host: 'acp.copernicus.org', scheme: 'https' }],
  [
    'https://acp.copernicus.org/articles/21/665/2021/',
    'journal',
    { host: 'acp.copernicus.org', scheme: 'https' },
  ],
  [
    'https://acp.copernicus.org/preprints/',
    'journal',
    { host: 'acp.copernicus.org', scheme: 'https' },
  ],
  [
    'https://acp.copernicus.org/preprints/recent/',
    'journal',
    { host: 'acp.copernicus.org', scheme: 'https' },
  ],
  [
    'https://acp.copernicus.org/preprints/latest/acp-2015-1016/',
    'journal',
    { host: 'acp.copernicus.org', scheme: 'https' },
  ],
  [
    'https://acp.copernicus.org/preprints/latest/32667/2014/',
    'journal',
    { host: 'acp.copernicus.org', scheme: 'https' },
  ],
  [
    'https://acp.copernicus.org/preprints/14/latest/2014/',
    'journal',
    { host: 'acp.copernicus.org', scheme: 'https' },
  ],
  [
    'https://acp.copernicus.org/preprints/acp-2015-1016/',
    'preprint',
    { host: 'acp.copernicus.org', preprint: 'acp-2015-1016', scheme: 'https' },
  ],
  [
    'https://acp.copernicus.org/preprints/acp-2015-1016/acp-2015-1016-rss2_0.xml',
    'preprint',
    { host: 'acp.copernicus.org', preprint: 'acp-2015-1016', scheme: 'https' },
  ],
  [
    'https://egusphere.copernicus.org/preprints/2022/egusphere-2022-1/',
    'preprint',
    {
      host: 'egusphere.copernicus.org',
      year: '2022',
      preprint: 'egusphere-2022-1',
      scheme: 'https',
    },
  ],
  [
    'https://egusphere.copernicus.org/preprints/2022/egusphere-2022-1/egusphere-2022-1-rss2_0.xml',
    'preprint',
    {
      host: 'egusphere.copernicus.org',
      year: '2022',
      preprint: 'egusphere-2022-1',
      scheme: 'https',
    },
  ],
  [
    'https://egusphere.copernicus.org/preprints/egusphere-2022-1/',
    'journal',
    { host: 'egusphere.copernicus.org', preprint: 'egusphere-2022-1', scheme: 'https' },
  ],
  [
    'https://egusphere.copernicus.org/preprints/egusphere-2022-1/egusphere-2022-1.pdf',
    'journal',
    { host: 'egusphere.copernicus.org', preprint: 'egusphere-2022-1', scheme: 'https' },
  ],
  [
    'https://acp.copernicus.org/preprints/14/32667/2014/',
    'preprint',
    { journal: 'acp', volume: '14', firstPage: '32667', year: '2014', scheme: 'https' },
  ],
  [
    'https://acp.copernicus.org/preprints/14/32667/2014/acpd-14-32667-2014-rss2_0.xml',
    'preprint',
    { journal: 'acp', volume: '14', firstPage: '32667', year: '2014', scheme: 'https' },
  ],
]

const edgePageCases: Array<PageCase> = [
  [
    'https://acp.copernicus.org/Preprints/acp-2015-1016/',
    'preprint',
    { host: 'acp.copernicus.org', preprint: 'acp-2015-1016', scheme: 'https' },
  ],
]

describe('copernicus', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(copernicus, [value, key, params], false)
  })

  it('should return undefined for a host outside copernicus.org', () => {
    const value = 'https://example.com/preprints/acp-2015-1016/'

    expect(copernicus.readUrl(value)).toBeUndefined()
  })

  describe('edge spellings', () => {
    it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(copernicus, [value, key, params], true)
    })
  })

  it.each(pageMainUrlCases)('should write the page of %s as %s', (value, expected) => {
    expect(copernicus.getMainUrl(value)).toBe(expected)
  })
})
