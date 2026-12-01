import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['laget.se', 'www.laget.se'], tenant: ['laget.se'] }

// A content host's label is letters and `-content`, as `g-content`.
const contentLabelRegex = /^[a-z]+-content$/i

// A team name carries no dot, so a dotted first segment is a file of the site.
const checks = { team: dotlessRegex }

// A club on its own domain is known only by its markers, so its feed is built but not claimed.
const feeds = feedRows([
  { key: 'news', main: 'https://www.laget.se/{team}/Home/NewsRss' },
  { key: 'news', main: '{scheme}://{host}/Home/NewsRss', isBuildOnly: true },
])

// A team's pages sit under its name on the main host. Every other page on the domain is the
// platform's own.
const pages = pageRows([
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

export const lagetFeeds = defineFeedUrls('laget', feeds, { hosts: { exact: hosts.exact }, checks })

export const lagetPages = definePageUrls(pages, { hosts: { tenant: hosts.tenant }, checks })

export const laget = definePlatform({
  hosts,
  feeds: lagetFeeds,
  pages: lagetPages,
})
