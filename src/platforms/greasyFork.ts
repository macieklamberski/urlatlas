import { isLocale } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// Sleazy Fork runs the same software, with its feeds on its own api host.
const hosts = { exact: ['greasyfork.org', 'sleazyfork.org'] }
const feedHosts = ['api.greasyfork.org', 'api.sleazyfork.org']

// The first path segment is a locale, as `en` or `zh-CN`, and a user id is digits.
const checks = { locale: isLocale, userId: digitsRegex }

// The feeds answer with a redirect to an HTML page without a locale in the path. A user feed lists
// only the scripts in the locale's language unless `filter_locale=0` is set, while the user page
// lists them all.
const feeds = feedRows([
  {
    key: 'user',
    main: '{scheme}://{host}/{locale}/scripts.atom?by={userId}&filter_locale=0',
  },
  { key: 'user', main: '{scheme}://{host}/{locale}/scripts.atom?by={userId}' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'new', main: '{scheme}://{host}/{locale}/scripts.atom?sort=created' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'updated', main: '{scheme}://{host}/{locale}/scripts.atom?sort=updated' },
])

const pages = pageRows([])

export const greasyFork = {
  hosts,
  feeds: defineFeedUrls('greasy-fork', feeds, { hosts: { exact: feedHosts }, checks }),
  pages: definePageUrls(pages, { hosts: { exact: feedHosts }, checks }),
} satisfies Platform
