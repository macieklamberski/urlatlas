import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex, hexOrHyphenRegex } from '../../utils/urls.js'

export const hosts = { tenant: ['legistar.com'] }

// A record id is digits, and its GUID is hex digits and hyphens.
export const checks = { id: digitsRegex, guid: hexOrHyphenRegex }

// A detail page sits at the site's root and names its record by id and GUID. Feed.ashx answers 410
// to an id without its own GUID, so a page is read only with both.
const pages = urlRows([
  { key: 'legislation', main: '{scheme}://{host}/LegislationDetail.aspx?ID={id}&GUID={guid}' },
  { key: 'meeting', main: '{scheme}://{host}/MeetingDetail.aspx?ID={id}&GUID={guid}' },
])

export const legistar = definePageUrls(pages, { hosts, checks, lenient: { textCase: true } })
