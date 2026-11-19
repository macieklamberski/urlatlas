import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

// Sleazy Fork runs the same software, with its feeds on its own api host.
const hosts = { exact: ['greasyfork.org', 'sleazyfork.org'] }
const feedHosts = ['api.greasyfork.org', 'api.sleazyfork.org']

// The feeds answer with a redirect to an HTML page without a locale in the path. A user feed lists
// only the scripts in the locale's language unless `filter_locale=0` is set, while the user page
// lists them all.
const feeds = defineFeedUrls(
  'greasy-fork',
  [
    {
      key: 'user',
      main: '{scheme}://{host}/{locale}/scripts.atom?by={userId}&filter_locale=0',
    },
    { key: 'user', main: '{scheme}://{host}/{locale}/scripts.atom?by={userId}' },
    { key: 'new', main: '{scheme}://{host}/{locale}/scripts.atom?sort=created' },
    { key: 'updated', main: '{scheme}://{host}/{locale}/scripts.atom?sort=updated' },
  ],
  { hosts: { exact: feedHosts } },
)

export const greasyFork = {
  hosts,
  feeds,
} satisfies Platform
