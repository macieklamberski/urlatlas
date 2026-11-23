import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { uuidRegex } from '../utils/urls.js'

const hosts = { exact: ['redcircle.com', 'www.redcircle.com'] }

// A feed is named by its show's uuid, never by the slug of the show page.
const checks = { showUuid: uuidRegex }

const feeds = feedRows([{ key: 'show', main: 'https://feeds.redcircle.com/{showUuid}' }])

const pages = pageRows([])

export const redcircle = {
  hosts,
  feeds: defineFeedUrls('redcircle', feeds, { checks }),
  pages: definePageUrls(pages, { checks }),
} satisfies Platform
