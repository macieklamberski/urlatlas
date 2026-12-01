import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['tildes.net', 'www.tildes.net'] }

// Tildes' feed views honour the ?tag= query (forces order=NEW server-side).
const feeds = feedRows([
  {
    key: 'group-tag',
    main: 'https://tildes.net/~{group}/topics.rss?tag={tag}',
    format: 'rss',
  },
  {
    key: 'group-tag',
    main: 'https://tildes.net/~{group}/topics.atom?tag={tag}',
    format: 'atom',
  },
  { key: 'group', main: 'https://tildes.net/~{group}/topics.rss', format: 'rss' },
  { key: 'group', main: 'https://tildes.net/~{group}/topics.atom', format: 'atom' },
  { key: 'tag', main: 'https://tildes.net/topics.rss?tag={tag}', format: 'rss' },
  { key: 'tag', main: 'https://tildes.net/topics.atom?tag={tag}', format: 'atom' },
  { key: 'topics', main: 'https://tildes.net/topics.rss', format: 'rss' },
  { key: 'topics', main: 'https://tildes.net/topics.atom', format: 'atom' },
])

// A group's topics and the topics of every group each narrow to a tag by the `tag` query.
const pages = pageRows([
  { key: 'group', main: 'https://tildes.net/~{group}{/tail*}?tag={tag}' },
  { key: 'group', main: 'https://tildes.net/~{group}{/tail*}' },
  { key: 'home', main: 'https://tildes.net{/tail*}?tag={tag}' },
  { key: 'home', main: 'https://tildes.net{/tail*}' },
])

export const tildesFeeds = defineFeedUrls('tildes', feeds)

export const tildesPages = definePageUrls(pages)

export const tildes = definePlatform({
  hosts,
  feeds: tildesFeeds,
  pages: tildesPages,
})
