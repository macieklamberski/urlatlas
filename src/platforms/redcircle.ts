import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { uuidRegex } from '../utils/urls.js'

const hosts = { exact: ['redcircle.com', 'www.redcircle.com'] }

// A feed is named by its show's uuid, never by the slug of the show page.
const feedChecks = { showUuid: uuidRegex }
const pageChecks = feedChecks

const feeds = feedRows([{ key: 'show', main: 'https://feeds.redcircle.com/{showUuid}' }])

// A show page under its slug names the show uuid in its `og:url` alone.
const pages = pageRows([
  { key: 'show', main: '{scheme}://{host}/shows/{showUuid}{/tail*}' },
  { key: 'slug', main: '{scheme}://{host}/shows/{slug}{/tail*}' },
])

export const redcircle = {
  hosts,
  feeds: defineFeedUrls('redcircle', feeds, { checks: feedChecks }),
  pages: definePageUrls(pages, { hosts, checks: pageChecks }),
} satisfies Platform
