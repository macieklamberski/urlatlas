import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A server is self-hosted on any domain, so the table only builds its feeds.
const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/feed/{username}' },
  { key: 'comments', main: '{scheme}://{host}/feed/{username}/comments' },
  { key: 'replies', main: '{scheme}://{host}/feed/{username}/replies' },
  { key: 'activity', main: '{scheme}://{host}/feed/{username}/activity' },
])

// A profile sits under `/profile/`, `/u/` or `/~` at the site's root.
const pages = pageRows([
  { key: 'profile', main: '{scheme}://{host}/profile/{username}{/tail*}' },
  { key: 'profile', main: '{scheme}://{host}/u/{username}{/tail*}' },
  { key: 'profile', main: '{scheme}://{host}/~{username}{/tail*}' },
])

export const friendica = definePlatform({
  feeds: defineFeedUrls('friendica', feeds, { lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages, { lenient: { fixedCase: true } }),
})
