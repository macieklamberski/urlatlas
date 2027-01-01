import { describe, expect, it } from 'bun:test'
import type { UrlValues } from 'urlmason'
import type { FeedClaimCase, FeedMainUrlCase } from '../../platforms/cases.js'
import { expectFeedHint, expectMainFeedUrl } from '../../platforms/cases.js'
import type { FeedFormat } from '../../types.js'
import { copernicus } from './copernicus.js'

type CopernicusKey = Parameters<typeof copernicus.getFeedUrl>[0]

const feedClaimCases: Array<FeedClaimCase> = [
  ['https://acp.copernicus.org/xml/rss2_0.xml', { key: 'copernicus:journal', format: 'rss' }],
  ['https://acp.copernicus.org/xml/atom1_0.xml', { key: 'copernicus:journal', format: 'atom' }],
  ['https://acp.copernicus.org/xml/rss1_0.xml', { key: 'copernicus:journal', format: 'rdf' }],
  [
    'https://acp.copernicus.org/preprints/acp-2015-1016/acp-2015-1016-rss2_0.xml',
    { key: 'copernicus:preprint', format: 'rss' },
  ],
  [
    'https://acp.copernicus.org/preprints/acp-2015-1016/acp-2015-1016-atom1_0.xml',
    { key: 'copernicus:preprint', format: 'atom' },
  ],
  [
    'https://acp.copernicus.org/preprints/acp-2015-1016/acp-2015-1016-rss1_0.xml',
    { key: 'copernicus:preprint', format: 'rdf' },
  ],
  [
    'https://egusphere.copernicus.org/preprints/2022/egusphere-2022-1/egusphere-2022-1-rss2_0.xml',
    { key: 'copernicus:preprint', format: 'rss' },
  ],
  [
    'https://egusphere.copernicus.org/preprints/2022/egusphere-2022-1/egusphere-2022-1-atom1_0.xml',
    { key: 'copernicus:preprint', format: 'atom' },
  ],
  [
    'https://egusphere.copernicus.org/preprints/2022/egusphere-2022-1/egusphere-2022-1-rss1_0.xml',
    { key: 'copernicus:preprint', format: 'rdf' },
  ],
  [
    'https://acp.copernicus.org/preprints/14/32667/2014/acpd-14-32667-2014-rss2_0.xml',
    { key: 'copernicus:preprint', format: 'rss' },
  ],
  [
    'https://acp.copernicus.org/preprints/14/32667/2014/acpd-14-32667-2014-atom1_0.xml',
    { key: 'copernicus:preprint', format: 'atom' },
  ],
  [
    'https://acp.copernicus.org/preprints/14/32667/2014/acpd-14-32667-2014-rss1_0.xml',
    { key: 'copernicus:preprint', format: 'rdf' },
  ],
]

const feedMainUrlCases: Array<FeedMainUrlCase> = [
  ['https://acp.copernicus.org/xml/rss0_91.xml', 'https://acp.copernicus.org/xml/rss2_0.xml'],
  [
    'https://acp.copernicus.org/preprints/acp-2015-1016/acp-2015-1016-rss0_91.xml',
    'https://acp.copernicus.org/preprints/acp-2015-1016/acp-2015-1016-rss2_0.xml',
  ],
  [
    'https://egusphere.copernicus.org/preprints/2022/egusphere-2022-1/egusphere-2022-1-rss0_91.xml',
    'https://egusphere.copernicus.org/preprints/2022/egusphere-2022-1/egusphere-2022-1-rss2_0.xml',
  ],
  [
    'https://acp.copernicus.org/preprints/14/32667/2014/acpd-14-32667-2014-rss0_91.xml',
    'https://acp.copernicus.org/preprints/14/32667/2014/acpd-14-32667-2014-rss2_0.xml',
  ],
  [
    'https://acp.copernicus.org/articles/xml/rss2_0.xml',
    'https://acp.copernicus.org/xml/rss2_0.xml',
  ],
  [
    'https://acp.copernicus.org/articles/xml/rss0_91.xml',
    'https://acp.copernicus.org/xml/rss2_0.xml',
  ],
  [
    'https://acp.copernicus.org/articles/xml/atom1_0.xml',
    'https://acp.copernicus.org/xml/atom1_0.xml',
  ],
  [
    'https://acp.copernicus.org/articles/xml/rss1_0.xml',
    'https://acp.copernicus.org/xml/rss1_0.xml',
  ],
]

const feedBuildCases: Array<[CopernicusKey, FeedFormat, UrlValues, string]> = [
  [
    'journal',
    'rss',
    { scheme: 'https', host: 'acp.copernicus.org' },
    'https://acp.copernicus.org/xml/rss2_0.xml',
  ],
  [
    'preprint',
    'rss',
    { scheme: 'https', host: 'acp.copernicus.org', preprint: 'acp-2015-1016' },
    'https://acp.copernicus.org/preprints/acp-2015-1016/acp-2015-1016-rss2_0.xml',
  ],
  [
    'preprint',
    'rss',
    {
      scheme: 'https',
      host: 'egusphere.copernicus.org',
      year: '2022',
      preprint: 'egusphere-2022-1',
    },
    'https://egusphere.copernicus.org/preprints/2022/egusphere-2022-1/egusphere-2022-1-rss2_0.xml',
  ],
  [
    'preprint',
    'rss',
    { journal: 'acp', volume: '14', firstPage: '32667', year: '2014' },
    'https://acp.copernicus.org/preprints/14/32667/2014/acpd-14-32667-2014-rss2_0.xml',
  ],
  [
    'journal',
    'atom',
    { scheme: 'https', host: 'acp.copernicus.org' },
    'https://acp.copernicus.org/xml/atom1_0.xml',
  ],
  [
    'preprint',
    'atom',
    { scheme: 'https', host: 'acp.copernicus.org', preprint: 'acp-2015-1016' },
    'https://acp.copernicus.org/preprints/acp-2015-1016/acp-2015-1016-atom1_0.xml',
  ],
  [
    'preprint',
    'atom',
    {
      scheme: 'https',
      host: 'egusphere.copernicus.org',
      year: '2022',
      preprint: 'egusphere-2022-1',
    },
    'https://egusphere.copernicus.org/preprints/2022/egusphere-2022-1/egusphere-2022-1-atom1_0.xml',
  ],
  [
    'preprint',
    'atom',
    { journal: 'acp', volume: '14', firstPage: '32667', year: '2014' },
    'https://acp.copernicus.org/preprints/14/32667/2014/acpd-14-32667-2014-atom1_0.xml',
  ],
  [
    'journal',
    'rdf',
    { scheme: 'https', host: 'acp.copernicus.org' },
    'https://acp.copernicus.org/xml/rss1_0.xml',
  ],
  [
    'preprint',
    'rdf',
    { scheme: 'https', host: 'acp.copernicus.org', preprint: 'acp-2015-1016' },
    'https://acp.copernicus.org/preprints/acp-2015-1016/acp-2015-1016-rss1_0.xml',
  ],
  [
    'preprint',
    'rdf',
    {
      scheme: 'https',
      host: 'egusphere.copernicus.org',
      year: '2022',
      preprint: 'egusphere-2022-1',
    },
    'https://egusphere.copernicus.org/preprints/2022/egusphere-2022-1/egusphere-2022-1-rss1_0.xml',
  ],
  [
    'preprint',
    'rdf',
    { journal: 'acp', volume: '14', firstPage: '32667', year: '2014' },
    'https://acp.copernicus.org/preprints/14/32667/2014/acpd-14-32667-2014-rss1_0.xml',
  ],
]

describe('copernicus', () => {
  describe('getFeedHint', () => {
    it.each(feedClaimCases)('should return the hint of %s', (value, expected) => {
      expectFeedHint(copernicus, [value, expected], false)
    })

    it('should return undefined for a host outside copernicus.org', () => {
      const value = 'https://example.com/xml/rss2_0.xml'

      expect(copernicus.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a feed named for another preprint', () => {
      const value = 'https://acp.copernicus.org/preprints/acp-2015-1016/acp-2015-1017-rss2_0.xml'

      expect(copernicus.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for a year that is no year', () => {
      const value =
        'https://egusphere.copernicus.org/preprints/latest/egusphere-2022-1/egusphere-2022-1-rss2_0.xml'

      expect(copernicus.getFeedHint(value)).toBeUndefined()
    })

    it('should return undefined for the preprint feed of a journal', () => {
      const value = 'https://acp.copernicus.org/preprints/xml/rss2_0.xml'

      expect(copernicus.getFeedHint(value)).toBeUndefined()
    })
  })

  describe('getMainFeedUrl', () => {
    it.each(feedMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainFeedUrl(copernicus, [value, expected], false)
    })
  })

  describe('getFeedUrl', () => {
    it.each(feedBuildCases)('should build the %s feed in %s', (key, format, value, expected) => {
      expect(copernicus.getFeedUrl(key, { values: value, format })).toBe(expected)
    })
  })
})
