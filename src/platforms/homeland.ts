import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// A forum is self-hosted on any domain, so the table only builds its feeds.
const feeds = feedRows([
  { key: 'node', main: '{scheme}://{host}/topics/node{node}/feed' },
  { key: 'topics', main: '{scheme}://{host}/topics/feed' },
])

// A node's topics sit under `/topics/node{node}` at any root. Every other page lists all topics.
const pages = pageRows([
  {
    key: 'node',
    main: '{scheme}://{host}/topics/node{node}{/tail*}',
    checks: { node: digitsRegex },
  },
  { key: 'topics', main: '{scheme}://{host}{/tail*}' },
])

export const homelandFeeds = defineFeedUrls('homeland', feeds)

export const homelandPages = definePageUrls(pages)

export const homeland = definePlatform({
  feeds: homelandFeeds,
  pages: homelandPages,
})
