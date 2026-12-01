import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['qiita.com', 'www.qiita.com'] }

// Qiita serves the user, tag and popular feeds at `/feed.atom` too. The literal rows read before
// `/{username}/feed`, so a user named popular-items or official-columns reads as the site feed.
const feeds = feedRows([
  { key: 'zine', main: 'https://qiita.com/official-columns/feed/', format: 'rss' },
  { key: 'zine', main: 'https://qiita.com/official-columns/feed/atom/', format: 'atom' },
  {
    key: 'popular',
    main: 'https://qiita.com/popular-items/feed',
    aliases: ['https://qiita.com/popular-items/feed.atom'],
  },
  {
    key: 'organization',
    main: 'https://qiita.com/organizations/{organization}/activities.atom',
  },
  {
    key: 'tag',
    main: 'https://qiita.com/tags/{tag}/feed',
    aliases: ['https://qiita.com/tags/{tag}/feed.atom'],
  },
  {
    key: 'posts',
    main: 'https://qiita.com/{username}/feed',
    aliases: ['https://qiita.com/{username}/feed.atom'],
  },
])

const pages = pageRows([
  { key: 'tag', main: 'https://qiita.com/tags/{tag}{/tail*}' },
  { key: 'organization', main: 'https://qiita.com/organizations/{organization}{/tail*}' },
  { key: 'popularItems', main: 'https://qiita.com/popular-items{/tail*}' },
  // Qiita Zine.
  { key: 'officialColumns', main: 'https://qiita.com/official-columns{/tail*}' },
  { key: 'user', main: 'https://qiita.com/{username}{/tail*}' },
])

export const qiitaFeeds = defineFeedUrls('qiita', feeds)

export const qiitaPages = definePageUrls(pages)

export const qiita = definePlatform({
  hosts,
  feeds: qiitaFeeds,
  pages: qiitaPages,
})
