import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { podcloud } from './podcloud.js'

const pageCases: Array<PageCase> = [
  ['https://alice.lepodcast.fr/', 'show', { host: 'alice.lepodcast.fr', scheme: 'https' }],
  [
    'https://alice.lepodcast.fr/2024/01/post',
    'show',
    { host: 'alice.lepodcast.fr', scheme: 'https' },
  ],
  ['http://alice.lepodcast.fr/', 'show', { host: 'alice.lepodcast.fr', scheme: 'http' }],
  ['https://podcloud.fr/podcast/alice', 'show', { show: 'alice', scheme: 'https' }],
  ['https://podcloud.fr/podcast/alice/episodes', 'show', { show: 'alice', scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'https://www.alice.lepodcast.fr/',
  'https://lepodcast.fr/',
  'https://www.lepodcast.fr/',
  'https://a.b.lepodcast.fr/',
  'https://example.com/',
  'https://podcloud.fr/',
  'https://podcloud.fr/podcast',
  'https://alice.podcloud.fr/podcast/alice',
]

const siteHosts: Array<string> = ['podcloud.fr', 'www.podcloud.fr']

describe('podcloud', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(podcloud, [value, key, params], false)
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(podcloud.readUrl(value)).toBeUndefined()
  })

  it.each(siteHosts)('should not read %s as the host of a show on any host', (host) => {
    const value = `https://${host}/about`

    expect(podcloud.readUrl(value, { isAnyHost: true })).toBeUndefined()
  })
})
