import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { tenant: ['sportsregions.fr'] }

// The apex, its www host and a host nested under it are the platform's own.
const portalHostRegex = /^(?:www\.|(?:[a-z0-9-]+\.){2,})?sportsregions\.fr$/

const pageHosts = { exact: [portalHostRegex], tenant: hosts.tenant }

// An event type id and a group id are digits.
export const checks = { typeId: digitsRegex, groupId: digitsRegex }

// The events page of a club, on its own domain too, filters
// by event type or group as its feed does. Any other page is a club's only on Sportsregions' own
// domain, so a read on any host takes no page the filters refuse.
const pages = urlRows([
  { key: 'portal', main: '{scheme}://{host}{/tail*}', checks: { host: portalHostRegex } },
  {
    key: 'filtered-events',
    main: '{scheme}://{host}/evenements?type_id={typeId}&groupe_id={groupId}',
  },
  { key: 'filtered-events', main: '{scheme}://{host}/evenements?type_id={typeId}' },
  { key: 'filtered-events', main: '{scheme}://{host}/evenements?groupe_id={groupId}' },
  { key: 'club', main: '{scheme}://{club}.{domain}{/tail*}' },
])

export const sportsregions = definePageUrls(pages, {
  hosts: pageHosts,
  checks,
  lenient: { trailingSlash: true, textCase: true },
})
