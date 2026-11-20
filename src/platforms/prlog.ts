import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['pressroom.prlog.org'] }

const feeds = defineFeedUrls('prlog', [
  { key: 'press-releases', main: 'https://pressroom.prlog.org/{pressroomId}/latest.xml' },
])

export const prlog = {
  hosts,
  feeds,
} satisfies Platform
