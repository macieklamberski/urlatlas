import { isAnyOf } from 'trousse'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['www.gets.govt.nz', 'gets.govt.nz'] }

// Without an agency's id, the feed behind a code holds the tenders of every agency.
const isAgencyFile = (value: string): boolean => {
  return !isAnyOf(value, 'ExternalRSSFeed.htm')
}

const checks = { file: isAgencyFile }

// A feed without a code, or behind `GETS`, does not name the agency's page, so it reads as the home
// page. That row sits above the agencies, since `GETS` is the code of one too.
const pages = urlRows([
  {
    key: 'home',
    main: '{scheme}://www.gets.govt.nz/ExternalIndex.htm',
    aliases: [
      '{scheme}://www.gets.govt.nz/ExternalRSSFeed.htm',
      '{scheme}://www.gets.govt.nz/GETS/ExternalRSSFeed.htm',
    ],
  },
  {
    key: 'agency',
    main: '{scheme}://www.gets.govt.nz/{agency}/ClientOrganisationTenders.htm',
    aliases: [
      '{scheme}://www.gets.govt.nz/{agency}/ExternalRSSFeed.htm?clientOrganisationID={organisationId}',
      '{scheme}://www.gets.govt.nz/{agency}/{file}{/tail*}',
    ],
  },
  { key: 'home', main: '{scheme}://www.gets.govt.nz{/tail*}' },
])

export const gets = definePageUrls(pages, { hosts, checks })
