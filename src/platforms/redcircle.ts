import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['redcircle.com', 'www.redcircle.com'] }

// A feed is named by its show's uuid, never by the slug of the show page.
const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

const feeds = defineFeedUrls(
  'redcircle',
  [{ key: 'show', main: 'https://feeds.redcircle.com/{showUuid}' }],
  {
    checks: { showUuid: uuidRegex },
  },
)

export const redcircle = {
  hosts,
  feeds,
} satisfies Platform
