import { describe, it } from 'bun:test'
import type { EmbedMainUrlCase, PageCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { gets } from './gets.js'

const pageCases: Array<PageCase> = [
  [
    'https://www.gets.govt.nz/AC/ClientOrganisationTenders.htm?action=open',
    'agency',
    { agency: 'AC', scheme: 'https' },
  ],
  [
    'https://www.gets.govt.nz/AC/ClientOrganisationTenders.htm',
    'agency',
    { agency: 'AC', scheme: 'https' },
  ],
  [
    'https://www.gets.govt.nz/AC/ClientOrganisationTenders.htm?action=close',
    'agency',
    { agency: 'AC', scheme: 'https' },
  ],
  [
    'https://www.gets.govt.nz/GETS/ExternalRSSFeed.htm?clientOrganisationID=542051',
    'home',
    { scheme: 'https' },
  ],
  ['https://www.gets.govt.nz/GETS/ExternalRSSFeed.htm', 'home', { scheme: 'https' }],
  [
    'https://www.gets.govt.nz/AC/ExternalRSSFeed.htm',
    'agency',
    { agency: 'AC', file: 'ExternalRSSFeed.htm', scheme: 'https' },
  ],
  [
    'https://www.gets.govt.nz/GETS/ClientOrganisationTenders.htm',
    'agency',
    { agency: 'GETS', scheme: 'https' },
  ],
  [
    'https://www.gets.govt.nz/AC/ExternalTenderDetails.htm?id=35766625',
    'agency',
    { agency: 'AC', file: 'ExternalTenderDetails.htm', scheme: 'https' },
  ],
  [
    'https://www.gets.govt.nz/AC/ExternalRSSFeed.htm?clientOrganisationID=542051',
    'agency',
    { agency: 'AC', organisationId: '542051', scheme: 'https' },
  ],
  [
    'https://www.gets.govt.nz/ExternalRSSFeed.htm?clientOrganisationID=542051',
    'home',
    { scheme: 'https' },
  ],
  ['https://www.gets.govt.nz/ExternalRSSFeed.htm', 'home', { scheme: 'https' }],
  ['https://www.gets.govt.nz/ExternalIndex.htm', 'home', { scheme: 'https' }],
]

const edgePageCases: Array<PageCase> = [
  ['https://gets.govt.nz/ExternalIndex.htm', 'home', { scheme: 'https' }],
]

const pageMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://www.gets.govt.nz/GETS/ExternalRSSFeed.htm?clientOrganisationID=542051',
    'https://www.gets.govt.nz/ExternalIndex.htm',
  ],
  ['https://www.gets.govt.nz/ExternalRSSFeed.htm', 'https://www.gets.govt.nz/ExternalIndex.htm'],
  [
    'https://www.gets.govt.nz/AC/ExternalRSSFeed.htm?clientOrganisationID=542051',
    'https://www.gets.govt.nz/AC/ClientOrganisationTenders.htm',
  ],
  [
    'https://www.gets.govt.nz/AC/ExternalTenderDetails.htm?id=35766625',
    'https://www.gets.govt.nz/AC/ClientOrganisationTenders.htm',
  ],
]

describe('gets', () => {
  describe('readUrl', () => {
    it.each(pageCases)('should read %s as the %s page', (value, key, params) => {
      expectRead(gets, [value, key, params], false)
    })

    describe('edge spellings', () => {
      it.each(edgePageCases)('should read %s as the %s page', (value, key, params) => {
        expectRead(gets, [value, key, params], true)
      })
    })
  })

  describe('getMainUrl', () => {
    it.each(pageMainUrlCases)('should rewrite %s to %s', (value, expected) => {
      expectMainUrl(gets, [value, expected], false)
    })
  })
})
