import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// A board runs on the employer's own domain, so the table only builds its feed. `ff=1` serves the
// full job descriptions, which the bare feed cuts short.
const feeds = defineFeedUrls('haley-jobs', [{ key: 'jobs', main: '{root}/rss/rss.smpl?ff=1' }])

export const haleyJobs = {
  feeds,
} satisfies Platform
