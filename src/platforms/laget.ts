import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['laget.se', 'www.laget.se'], tenants: ['laget.se'] }

// A team name carries no dot, so a dotted first segment is a file of the site.
const checks = { team: dotlessRegex }

// A club on its own domain is known only by its markers, so its feed is built but not claimed.
const feeds = feedRows([
  { key: 'news', main: 'https://www.laget.se/{team}/Home/NewsRss' },
  { key: 'news', main: '{scheme}://{host}/Home/NewsRss', isBuildOnly: true },
])

// A team's pages sit under its name on the main host.
const pages = pageRows([{ key: 'team', main: '{scheme}://{host}/{team}/{*}' }])

export const laget = {
  hosts,
  feeds: defineFeedUrls('laget', feeds, { hosts: { exact: hosts.exact }, checks }),
  pages: defineUrls(pages, {
    hosts: { exact: hosts.exact },
    checks,
    isFallThrough: true,
  }),
} satisfies Platform
