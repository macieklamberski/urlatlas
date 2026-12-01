import { isLocale } from 'trousse'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// Sleazy Fork runs the same software. Each site serves its feeds on an `api` host in front of its
// own domain.
const hosts = { exact: ['greasyfork.org', 'sleazyfork.org'] }
const feedHosts = { tenant: ['greasyfork.org', 'sleazyfork.org'] }

// The first path segment is a locale, as `en` or `zh-CN`.
const feedChecks = { locale: isLocale, userId: digitsRegex }

const pageChecks = { locale: isLocale, userId: digitsRegex, scriptId: digitsRegex }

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

// A page path may open with a locale, and a user or script segment is `{id}-{slug}`, the slug
// optional.
const pages = pageRows([
  { key: 'user', main: '{scheme}://{host}/{locale}/users/{userId}-{name}{/tail*}' },
  { key: 'user', main: '{scheme}://{host}/{locale}/users/{userId}{/tail*}' },
  { key: 'user', main: '{scheme}://{host}/users/{userId}-{name}{/tail*}' },
  { key: 'user', main: '{scheme}://{host}/users/{userId}{/tail*}' },
  { key: 'script', main: '{scheme}://{host}/{locale}/scripts/{scriptId}-{slug}{/tail*}' },
  { key: 'script', main: '{scheme}://{host}/{locale}/scripts/{scriptId}{/tail*}' },
  { key: 'script', main: '{scheme}://{host}/scripts/{scriptId}-{slug}{/tail*}' },
  { key: 'script', main: '{scheme}://{host}/scripts/{scriptId}{/tail*}' },
  { key: 'home', main: '{scheme}://{host}/{locale}{/tail*}' },
  { key: 'home', main: '{scheme}://{host}{/tail*}' },
])

export const greasyForkFeeds = defineFeedUrls('greasy-fork', feeds, {
  hosts: feedHosts,
  checks: feedChecks,
})

export const greasyForkPages = definePageUrls(pages, { hosts, checks: pageChecks })

export const greasyFork = definePlatform({
  hosts,
  feeds: greasyForkFeeds,
  pages: greasyForkPages,
})
