import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['www.gets.govt.nz', 'gets.govt.nz'] }

// The feed a page links holds the agency's id and no code, so it reads as the home page.
const pages = urlRows([
  {
    key: 'agency',
    main: '{scheme}://www.gets.govt.nz/{agency}/ClientOrganisationTenders.htm?action=open',
    aliases: [
      '{scheme}://www.gets.govt.nz/{agency}/ExternalRSSFeed.htm?clientOrganisationID={organisationId}',
      '{scheme}://www.gets.govt.nz/{agency}/{file}{/tail*}',
    ],
  },
  { key: 'home', main: '{scheme}://www.gets.govt.nz{/tail*}' },
])

export const gets = definePageUrls(pages, { hosts })
