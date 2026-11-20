import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['redcircle.com', 'www.redcircle.com'] }

// A feed is named by its show's uuid, never by the slug of the show page.
const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

const checks = { showUuid: uuidRegex }

const feeds = [{ key: 'show', main: 'https://feeds.redcircle.com/{showUuid}' }] as const

const pages = [] as const

export const redcircle = {
  hosts,
  feeds: defineFeedUrls('redcircle', feeds, { checks }),
  pages: defineUrls(pages, { checks }),
} satisfies Platform
