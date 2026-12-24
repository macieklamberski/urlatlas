import { isSubdomainOf } from 'trousse'
import type { UrlTableOptions } from 'urlmason'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// A chamber's feeds on its chambermaster.com or memberzone.com subdomain redirect to the sign-in
// page over http and https alike, so the table only claims them there.
export const hosts = { tenant: ['chambermaster.com', 'memberzone.com'] }
// A preview host keeps the page's own scheme, and serves the feeds over both. It is one label
// under gochambermaster.com or under its preview subdomain.
const previewDomains = ['gochambermaster.com', 'preview.gochambermaster.com']

export const options: UrlTableOptions = { hosts: { tenant: [...hosts.tenant, ...previewDomains] } }

// A page on a platform subdomain gets no feeds, so it goes on to the other methods.
const isChamberHost = (host: string): boolean => {
  return !isSubdomainOf(`https://${host}`, hosts.tenant)
}

const checks = { host: isChamberHost }

// A chamber's site runs on its own domain, and its first segment names a section.
const pages = urlRows([
  { key: 'events', main: '{scheme}://{host}/events{/tail*}' },
  { key: 'directory', main: '{scheme}://{host}/list{/tail*}' },
  { key: 'jobs', main: '{scheme}://{host}/jobs{/tail*}' },
  { key: 'hotDeals', main: '{scheme}://{host}/hotdeals{/tail*}' },
  {
    key: 'marketSpace',
    main: '{scheme}://{host}/marketspace{/tail*}',
    aliases: [
      // The market items feed links its items here, and the page renders the same listing.
      '{scheme}://{host}/marketplace{/tail*}',
    ],
  },
  { key: 'news', main: '{scheme}://{host}/news{/tail*}' },
  { key: 'memberToMember', main: '{scheme}://{host}/membertomember{/tail*}' },
])

export const chambermaster = definePageUrls(pages, {
  ...options,
  checks,
  lenient: { textCase: true },
})
