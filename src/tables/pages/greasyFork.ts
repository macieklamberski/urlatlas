import { isLocale } from 'trousse'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// Sleazy Fork runs the same software. Each site serves its feeds on an `api` host in front of its
// own domain, which redirects http to https.
export const hosts = { exact: ['greasyfork.org', 'sleazyfork.org'] }

const pageChecks = { locale: isLocale, userId: digitsRegex, scriptId: digitsRegex }

// A page path may open with a locale, and a user or script segment is `{id}-{slug}`, the slug
// optional.
const pages = urlRows([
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

export const greasyFork = definePageUrls(pages, {
  hosts,
  checks: pageChecks,
  lenient: { textCase: true },
})
