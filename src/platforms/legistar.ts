import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex, hexOrHyphenRegex } from '../utils/urls.js'

const hosts = { tenant: ['legistar.com'] }

// A record id is digits, and its GUID is hex digits and hyphens.
const feedChecks = { id: digitsRegex, guid: hexOrHyphenRegex }
const pageChecks = feedChecks

// A feed on a client's custom domain carries nothing that names Legistar, so the table claims a
// feed only on a Legistar host and builds it on any.
const feeds = feedRows([
  { key: 'legislation', main: '{scheme}://{host}/Feed.ashx?M=LD&ID={id}&GUID={guid}' },
  {
    key: 'meeting',
    main: '{scheme}://{host}/Feed.ashx?M=CalendarDetail&ID={id}&GUID={guid}',
  },
  // A detail page links its feed on the client's own domain, so it is read on any host.
  { key: 'legislation', main: '{scheme}://{host}/Feed.ashx?M=LD&ID={id}&GUID={guid}' },
  { key: 'meeting', main: '{scheme}://{host}/Feed.ashx?M=CalendarDetail&ID={id}&GUID={guid}' },
])

// A detail page sits at the site's root and names its record by id and GUID. Feed.ashx answers 410
// to an id without its own GUID, so a page is read only with both.
const pages = pageRows([
  { key: 'legislation', main: '{scheme}://{host}/LegislationDetail.aspx?ID={id}&GUID={guid}' },
  { key: 'meeting', main: '{scheme}://{host}/MeetingDetail.aspx?ID={id}&GUID={guid}' },
])

export const legistar = {
  hosts,
  // Legistar's server reads `&amp;` between parameters as `&`.
  feeds: defineFeedUrls('legistar', feeds, {
    hosts,
    lenient: { ampersandEntity: true },
    checks: feedChecks,
  }),
  pages: definePageUrls(pages, { hosts, checks: pageChecks }),
} satisfies Platform
