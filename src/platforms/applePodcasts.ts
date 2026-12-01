import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['podcasts.apple.com'] }

// A podcast id is digits.
const checks = { id: digitsRegex }

// A directory: each podcast's feed is hosted elsewhere, and only its page names it.
const feeds = feedRows([])

// A podcast page is `/{locale}/podcast/{name}/id{id}`, with the locale and the name optional.
const pages = pageRows([
  {
    key: 'podcast',
    main: 'https://podcasts.apple.com/{locale}/podcast/{name}/id{id}{/tail*}',
    aliases: [
      'https://podcasts.apple.com/{locale}/podcast/id{id}{/tail*}',
      'https://podcasts.apple.com/podcast/{name}/id{id}{/tail*}',
      'https://podcasts.apple.com/podcast/id{id}{/tail*}',
    ],
  },
])

export const applePodcastsFeeds = defineFeedUrls('apple-podcasts', feeds)

export const applePodcastsPages = definePageUrls(pages, { checks })

export const applePodcasts = definePlatform({
  hosts,
  feeds: applePodcastsFeeds,
  pages: applePodcastsPages,
})
