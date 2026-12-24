import { isAnyOf } from 'trousse'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { dotlessRegex } from '../../utils/urls.js'

// The hosts that name a journal by the first path segment, so a feed there sits under that name.
export const hosts = {
  exact: ['asylums.insanejournal.com', 'feeds.insanejournal.com', 'users.insanejournal.com'],
  tenant: ['insanejournal.com'],
}

export const isPathHost = (host: string): boolean => {
  return isAnyOf(host, hosts.exact)
}

// The apex and www name a journal in the path too, and serve no journal's feeds.
const siteHosts = ['insanejournal.com', 'www.insanejournal.com']

const isJournalHost = (host: string): boolean => {
  return !isPathHost(host) && !isAnyOf(host, siteHosts)
}

// A journal or asylum name carries no dot, so a dotted segment such as `robots.txt` is a file
// of the site.
export const checks = { journal: dotlessRegex, asylum: dotlessRegex }

// A path host names the journal in the first path segment, so `/data/rss` at its root is no feed.
export const rootChecks = { host: isJournalHost }

// The www host names a journal under `/users/` or `/~` and an asylum under `/asylum/` or
// `/community/`. The asylums, feeds and users hosts name the asylum, the syndicated feed or the
// journal by the first segment, and any other subdomain is a journal's own host. A tag page names
// its tag after the journal.
const pages = urlRows([
  {
    key: 'pathJournal',
    main: '{scheme}://www.insanejournal.com/users/{journal}/tag/{tag}{/tail*}',
    aliases: [
      '{scheme}://www.insanejournal.com/~{journal}/tag/{tag}{/tail*}',
      '{scheme}://insanejournal.com/users/{journal}/tag/{tag}{/tail*}',
      '{scheme}://insanejournal.com/~{journal}/tag/{tag}{/tail*}',
    ],
  },
  {
    key: 'pathJournal',
    main: '{scheme}://www.insanejournal.com/users/{journal}{/tail*}',
    aliases: [
      '{scheme}://www.insanejournal.com/~{journal}{/tail*}',
      '{scheme}://insanejournal.com/users/{journal}{/tail*}',
      '{scheme}://insanejournal.com/~{journal}{/tail*}',
    ],
  },
  {
    key: 'asylum',
    main: '{scheme}://www.insanejournal.com/asylum/{asylum}/tag/{tag}{/tail*}',
    aliases: [
      '{scheme}://www.insanejournal.com/community/{asylum}/tag/{tag}{/tail*}',
      '{scheme}://insanejournal.com/asylum/{asylum}/tag/{tag}{/tail*}',
      '{scheme}://insanejournal.com/community/{asylum}/tag/{tag}{/tail*}',
      '{scheme}://asylums.insanejournal.com/{asylum}/tag/{tag}{/tail*}',
    ],
  },
  {
    key: 'asylum',
    main: '{scheme}://www.insanejournal.com/asylum/{asylum}{/tail*}',
    aliases: [
      '{scheme}://www.insanejournal.com/community/{asylum}{/tail*}',
      '{scheme}://insanejournal.com/asylum/{asylum}{/tail*}',
      '{scheme}://insanejournal.com/community/{asylum}{/tail*}',
      '{scheme}://asylums.insanejournal.com/{asylum}{/tail*}',
    ],
  },
  { key: 'syndicated', main: '{scheme}://feeds.insanejournal.com/{journal}/tag/{tag}{/tail*}' },
  { key: 'syndicated', main: '{scheme}://feeds.insanejournal.com/{journal}{/tail*}' },
  { key: 'usersJournal', main: '{scheme}://users.insanejournal.com/{journal}/tag/{tag}{/tail*}' },
  { key: 'usersJournal', main: '{scheme}://users.insanejournal.com/{journal}{/tail*}' },
  {
    key: 'journal',
    main: '{scheme}://{host}/tag/{tag}{/tail*}',
    checks: rootChecks,
  },
  {
    key: 'journal',
    main: '{scheme}://{host}{/tail*}',
    checks: rootChecks,
  },
])

export const insanejournal = definePageUrls(pages, {
  hosts: { tenant: hosts.tenant },
  checks,
  lenient: { textCase: true },
})
