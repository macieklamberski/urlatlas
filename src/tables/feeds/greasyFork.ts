import { isLocale } from 'trousse'
import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

const feedHosts = { tenant: ['greasyfork.org', 'sleazyfork.org'] }

// The first path segment is a locale, as `en` or `zh-CN`.
const feedChecks = { locale: isLocale, userId: digitsRegex }

// The feeds answer with a redirect to an HTML page without a locale in the path. A user feed lists
// only the scripts in the locale's language unless `filter_locale=0` is set, while the user page
// lists them all. A page without a locale redirects to one by the browser language, so its feeds
// are built under `en`.
const feeds = feedRows([
  {
    key: 'user',
    main: '{scheme}://api.{domain}/{locale}/scripts.atom?by={userId}&filter_locale=0',
  },
  { key: 'user', main: '{scheme}://api.{domain}/{locale}/scripts.atom?by={userId}' },
  {
    key: 'user',
    main: '{scheme}://api.{domain}/en/scripts.atom?by={userId}&filter_locale=0',
    isBuildOnly: true,
  },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'new', main: '{scheme}://api.{domain}/{locale}/scripts.atom?sort=created' },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'new', main: '{scheme}://api.{domain}/en/scripts.atom?sort=created', isBuildOnly: true },
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'updated', main: '{scheme}://api.{domain}/{locale}/scripts.atom?sort=updated' },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'updated',
    main: '{scheme}://api.{domain}/en/scripts.atom?sort=updated',
    isBuildOnly: true,
  },
])

export const greasyFork = defineFeedUrls('greasy-fork', feeds, {
  hosts: feedHosts,
  checks: feedChecks,
})
