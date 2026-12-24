import { isAnyOf } from 'trousse'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { dotlessRegex } from '../../utils/urls.js'

export const hosts = {
  exact: ['users.livejournal.com', 'community.livejournal.com'],
  tenant: ['livejournal.com'],
}

// The mobile site and the syndication host name a journal in the path, in a form no feed is
// served under.
const pathOnlyHosts = ['m.livejournal.com', 'syndicated.livejournal.com']

const isJournalHost = (host: string): boolean => {
  return !isAnyOf(host, pathOnlyHosts)
}

// The users and community hosts name a journal in the path, so their bare host is no journal.
export const isJournalSubdomain = (host: string): boolean => {
  return !isAnyOf(host, [...pathOnlyHosts, ...hosts.exact])
}

// A journal name carries no dot, so a dotted segment such as `robots.txt` is a file of the
// site.
export const checks = { host: isJournalHost, journal: dotlessRegex }

// The www, users and community hosts name a journal in the path, and a journal's own subdomain
// names it in the host. A tag page names its tag after the journal.
const pages = urlRows([
  {
    key: 'tag',
    main: '{scheme}://www.livejournal.com/users/{journal}/tag/{tag}{/tail*}',
    aliases: ['{scheme}://www.livejournal.com/~{journal}/tag/{tag}{/tail*}'],
  },
  {
    key: 'journal',
    main: '{scheme}://www.livejournal.com/users/{journal}{/tail*}',
    aliases: ['{scheme}://www.livejournal.com/~{journal}{/tail*}'],
  },
  { key: 'tag', main: '{scheme}://users.livejournal.com/{journal}/tag/{tag}{/tail*}' },
  { key: 'journal', main: '{scheme}://users.livejournal.com/{journal}{/tail*}' },
  { key: 'tag', main: '{scheme}://community.livejournal.com/{journal}/tag/{tag}{/tail*}' },
  { key: 'journal', main: '{scheme}://community.livejournal.com/{journal}{/tail*}' },
  {
    key: 'tag',
    main: '{scheme}://{host}/tag/{tag}{/tail*}',
    checks: { host: isJournalSubdomain },
  },
  { key: 'journal', main: '{scheme}://{host}{/tail*}', checks: { host: isJournalSubdomain } },
])

export const livejournal = definePageUrls(pages, {
  hosts: { tenant: hosts.tenant },
  checks,
  lenient: { textCase: true },
})
