import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { dotlessRegex } from '../../utils/urls.js'

export const hosts = { exact: ['laget.se', 'www.laget.se'], tenant: ['laget.se'] }

// A content host's label is letters and `-content`, as `g-content`.
const contentLabelRegex = /^[a-z]+-content$/i

// A team name carries no dot, so a dotted first segment is a file of the site.
export const checks = { team: dotlessRegex }

// A team's pages sit under its name on the main host. Every other page on the domain is the
// platform's own.
const pages = urlRows([
  {
    key: 'team',
    main: '{scheme}://www.laget.se/{team}{/tail*}',
    aliases: ['{scheme}://laget.se/{team}{/tail*}'],
  },
  { key: 'platform', main: '{scheme}://laget.se{/tail*}' },
  // Both club templates load their stylesheets and scripts from a content host, as
  // g-content.laget.se.
  {
    key: 'asset',
    main: '{scheme}://{label}.{domain}{/tail*}',
    checks: { label: contentLabelRegex },
  },
  { key: 'platform', main: '{scheme}://{label}.{domain}{/tail*}' },
])

export const laget = definePageUrls(pages, {
  hosts: { tenant: hosts.tenant },
  checks,
  lenient: { tenantWww: true },
})
