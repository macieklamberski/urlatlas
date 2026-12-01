import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { uuidRegex } from '../utils/urls.js'

const hosts = { exact: ['redcircle.com', 'www.redcircle.com'] }

// A feed is named by its show's uuid, never by the slug of the show page.
const checks = { showUuid: uuidRegex }

const feeds = feedRows([{ key: 'show', main: 'https://feeds.redcircle.com/{showUuid}' }])

// A show page under its slug names the show uuid in its `og:url` alone.
const pages = pageRows([
  { key: 'show', main: '{scheme}://{host}/shows/{showUuid}{/tail*}' },
  { key: 'slug', main: '{scheme}://{host}/shows/{slug}{/tail*}' },
])

export const redcircleFeeds = defineFeedUrls('redcircle', feeds, {
  checks,
  lenient: { trailingSlash: true },
})

export const redcirclePages = definePageUrls(pages, { hosts, checks })

export const redcircle = definePlatform({
  hosts,
  feeds: redcircleFeeds,
  pages: redcirclePages,
})
