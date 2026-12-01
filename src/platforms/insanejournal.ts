import { isAnyOf } from 'trousse'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { dotlessRegex, wordOrHyphenRegex } from '../utils/urls.js'

// The hosts that name a journal by the first path segment, so a feed there sits under that name.
const hosts = {
  exact: ['asylums.insanejournal.com', 'feeds.insanejournal.com', 'users.insanejournal.com'],
  tenant: ['insanejournal.com'],
}

const isPathHost = (host: string): boolean => {
  return isAnyOf(host, hosts.exact)
}

// The apex and www name a journal in the path too, and serve no journal's feeds.
const siteHosts = ['insanejournal.com', 'www.insanejournal.com']

const isJournalHost = (host: string): boolean => {
  return !isPathHost(host) && !isAnyOf(host, siteHosts)
}

// A journal name carries no dot, so a dotted segment such as `robots.txt` is a file of the
// site.
const checks = { journal: dotlessRegex }
// A feed under a journal's path is a feed on a path host alone, and `www` in front of one is no
// path host.
const pathChecks = { host: isPathHost }
// A path host names the journal in the first path segment, so `/data/rss` at its root is no feed.
const rootChecks = { host: isJournalHost }
// A journal named in a path is built into a host label, which holds no space or other character
// a host refuses.
const labelChecks = { journal: wordOrHyphenRegex }

// A feed under a journal's path is built on the host of its page, so the build rows come first:
// a page fills the `{host}` of a subdomain row too. A page on www or the apex fills a `{host}` no
// feed sits on, so every `{host}` row checks it, and the journal falls to its own subdomain.
const feeds = feedRows([
  {
    key: 'posts-tag',
    main: '{scheme}://{host}/{journal}/data/rss?tag={tag}',
    format: 'rss',
    checks: pathChecks,
    isBuildOnly: true,
  },
  {
    key: 'posts-tag',
    main: '{scheme}://{host}/{journal}/data/atom?tag={tag}',
    format: 'atom',
    checks: pathChecks,
    isBuildOnly: true,
  },
  {
    key: 'posts',
    main: '{scheme}://{host}/{journal}/data/rss',
    format: 'rss',
    checks: pathChecks,
    isBuildOnly: true,
  },
  {
    key: 'posts',
    main: '{scheme}://{host}/{journal}/data/atom',
    format: 'atom',
    checks: pathChecks,
    isBuildOnly: true,
  },
  {
    key: 'userpics',
    main: '{scheme}://{host}/{journal}/data/userpics',
    format: 'atom',
    checks: pathChecks,
    isBuildOnly: true,
  },
  {
    key: 'posts-tag',
    main: '{scheme}://{host}/{journal}/data/rss?tag={tag}',
    format: 'rss',
    checks: pathChecks,
  },
  {
    key: 'posts-tag',
    main: '{scheme}://{host}/{journal}/data/atom?tag={tag}',
    format: 'atom',
    checks: pathChecks,
  },
  {
    key: 'posts',
    main: '{scheme}://{host}/{journal}/data/rss',
    format: 'rss',
    checks: pathChecks,
  },
  {
    key: 'posts',
    main: '{scheme}://{host}/{journal}/data/atom',
    format: 'atom',
    checks: pathChecks,
  },
  {
    key: 'userpics',
    main: '{scheme}://{host}/{journal}/data/userpics',
    format: 'atom',
    checks: pathChecks,
  },
  {
    key: 'posts-tag',
    main: '{scheme}://{host}/data/rss?tag={tag}',
    format: 'rss',
    checks: rootChecks,
  },
  {
    key: 'posts-tag',
    main: '{scheme}://{host}/data/atom?tag={tag}',
    format: 'atom',
    checks: rootChecks,
  },
  { key: 'posts', main: '{scheme}://{host}/data/rss', format: 'rss', checks: rootChecks },
  { key: 'posts', main: '{scheme}://{host}/data/atom', format: 'atom', checks: rootChecks },
  { key: 'userpics', main: '{scheme}://{host}/data/userpics', format: 'atom', checks: rootChecks },
  // An asylum named on www serves its feeds on the asylums host.
  {
    key: 'posts-tag',
    main: 'https://asylums.insanejournal.com/{asylum}/data/rss?tag={tag}',
    format: 'rss',
    isBuildOnly: true,
  },
  {
    key: 'posts-tag',
    main: 'https://asylums.insanejournal.com/{asylum}/data/atom?tag={tag}',
    format: 'atom',
    isBuildOnly: true,
  },
  {
    key: 'posts',
    main: 'https://asylums.insanejournal.com/{asylum}/data/rss',
    format: 'rss',
    isBuildOnly: true,
  },
  {
    key: 'posts',
    main: 'https://asylums.insanejournal.com/{asylum}/data/atom',
    format: 'atom',
    isBuildOnly: true,
  },
  {
    key: 'userpics',
    main: 'https://asylums.insanejournal.com/{asylum}/data/userpics',
    format: 'atom',
    isBuildOnly: true,
  },
  // A journal named on www serves its feeds on its own subdomain.
  {
    key: 'posts-tag',
    main: '{scheme}://{journal}.insanejournal.com/data/rss?tag={tag}',
    format: 'rss',
    checks: labelChecks,
    isBuildOnly: true,
  },
  {
    key: 'posts-tag',
    main: '{scheme}://{journal}.insanejournal.com/data/atom?tag={tag}',
    format: 'atom',
    checks: labelChecks,
    isBuildOnly: true,
  },
  {
    key: 'posts',
    main: '{scheme}://{journal}.insanejournal.com/data/rss',
    format: 'rss',
    checks: labelChecks,
    isBuildOnly: true,
  },
  {
    key: 'posts',
    main: '{scheme}://{journal}.insanejournal.com/data/atom',
    format: 'atom',
    checks: labelChecks,
    isBuildOnly: true,
  },
  {
    key: 'userpics',
    main: '{scheme}://{journal}.insanejournal.com/data/userpics',
    format: 'atom',
    checks: labelChecks,
    isBuildOnly: true,
  },
])

// The www host names a journal under `/users/` or `/~` and an asylum under `/asylum/` or
// `/community/`. The asylums, feeds and users hosts name the asylum, the syndicated feed or the
// journal by the first segment, and any other subdomain is a journal's own host. A tag page names
// its tag after the journal.
const pages = pageRows([
  {
    key: 'pathJournal',
    main: 'https://www.insanejournal.com/users/{journal}/tag/{tag}{/tail*}',
    aliases: [
      'https://www.insanejournal.com/~{journal}/tag/{tag}{/tail*}',
      'https://insanejournal.com/users/{journal}/tag/{tag}{/tail*}',
      'https://insanejournal.com/~{journal}/tag/{tag}{/tail*}',
    ],
  },
  {
    key: 'pathJournal',
    main: 'https://www.insanejournal.com/users/{journal}{/tail*}',
    aliases: [
      'https://www.insanejournal.com/~{journal}{/tail*}',
      'https://insanejournal.com/users/{journal}{/tail*}',
      'https://insanejournal.com/~{journal}{/tail*}',
    ],
  },
  {
    key: 'asylum',
    main: 'https://www.insanejournal.com/asylum/{journal}/tag/{tag}{/tail*}',
    aliases: [
      'https://www.insanejournal.com/community/{journal}/tag/{tag}{/tail*}',
      'https://insanejournal.com/asylum/{journal}/tag/{tag}{/tail*}',
      'https://insanejournal.com/community/{journal}/tag/{tag}{/tail*}',
      'https://asylums.insanejournal.com/{journal}/tag/{tag}{/tail*}',
    ],
  },
  {
    key: 'asylum',
    main: 'https://www.insanejournal.com/asylum/{journal}{/tail*}',
    aliases: [
      'https://www.insanejournal.com/community/{journal}{/tail*}',
      'https://insanejournal.com/asylum/{journal}{/tail*}',
      'https://insanejournal.com/community/{journal}{/tail*}',
      'https://asylums.insanejournal.com/{journal}{/tail*}',
    ],
  },
  { key: 'syndicated', main: 'https://feeds.insanejournal.com/{journal}/tag/{tag}{/tail*}' },
  { key: 'syndicated', main: 'https://feeds.insanejournal.com/{journal}{/tail*}' },
  { key: 'usersJournal', main: 'https://users.insanejournal.com/{journal}/tag/{tag}{/tail*}' },
  { key: 'usersJournal', main: 'https://users.insanejournal.com/{journal}{/tail*}' },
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

export const insanejournalFeeds = defineFeedUrls('insanejournal', feeds, {
  hosts: { tenant: hosts.tenant },
  checks,
  lenient: { trailingSlash: true },
})

export const insanejournalPages = definePageUrls(pages, { hosts: { tenant: hosts.tenant }, checks })

export const insanejournal = definePlatform({
  hosts,
  feeds: insanejournalFeeds,
  pages: insanejournalPages,
})
