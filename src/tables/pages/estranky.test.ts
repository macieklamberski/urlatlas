import { describe, expect, it } from 'bun:test'
import type { PageCase } from '../../platforms/cases.js'
import { expectRead } from '../../platforms/cases.js'
import { estranky } from './estranky.js'

const pageCases: Array<PageCase> = [
  [
    'https://example.estranky.cz/',
    'site',
    { site: 'example', domain: 'estranky.cz', scheme: 'https' },
  ],
  [
    'https://example.estranky.cz/clanky/fkd-a/zapas.html',
    'site',
    { site: 'example', domain: 'estranky.cz', scheme: 'https' },
  ],
  [
    'https://example.estranky.sk/',
    'site',
    { site: 'example', domain: 'estranky.sk', scheme: 'https' },
  ],
  ['https://estranky.sk/', 'platform', { host: 'estranky.sk', scheme: 'https' }],
  ['https://www.estranky.cz/', 'platform', { host: 'www.estranky.cz', scheme: 'https' }],
  [
    'https://s3a.estranky.cz/css/d1000000011.css?nc=1910677575',
    'asset',
    { host: 's3a.estranky.cz', scheme: 'https' },
  ],
  ['https://s3c.estranky.sk/js/ui.js?nc=1', 'asset', { host: 's3c.estranky.sk', scheme: 'https' }],
  [
    'https://s3a.eoldal.hu/css/d1000000021.css',
    'asset',
    { host: 's3a.eoldal.hu', scheme: 'https' },
  ],
]

const anyHostPageCases: Array<PageCase> = [
  ['https://www.example.com/', 'site', { host: 'www.example.com', scheme: 'https' }],
  ['https://www.example.com/fotoalbum/', 'site', { host: 'www.example.com', scheme: 'https' }],
  [
    'https://www.example.com/clanky/aktuality/',
    'site',
    { host: 'www.example.com', scheme: 'https' },
  ],
  ['https://www.estranky.cz/', 'platform', { host: 'www.estranky.cz', scheme: 'https' }],
]

const refusedPageValues: Array<string> = [
  'http://www.example.estranky.cz/clanky/',
  'https://a.example.estranky.cz/',
  'https://www.example.com/',
  'https://example.eoldal.hu/',
]

describe('estranky', () => {
  it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
    expectRead(estranky, [value, key, params], false)
  })

  it.each(anyHostPageCases)('should read %s as the %s page on any host', (value, key, params) => {
    expectRead(estranky, [value, key, params], false, { isAnyHost: true })
  })

  it.each(refusedPageValues)('should return undefined for %s', (value) => {
    expect(estranky.readUrl(value)).toBeUndefined()
  })
})
