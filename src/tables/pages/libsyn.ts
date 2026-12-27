import { isAnyOf } from 'trousse'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { tenant: ['libsyn.com'] }
// These hosts name a show by its id in the path and are no show's own host: feeds.libsyn.com/rss
// answers 404.
const showIdHosts = ['feeds.libsyn.com', 'rss.libsyn.com', 'sites.libsyn.com']

const isShowHost = (host: string): boolean => {
  return !isAnyOf(host, showIdHosts)
}

const isShowLabel = (slug: string, params: Record<string, string | undefined>): boolean => {
  if (!params.domain) {
    return false
  }

  return isShowHost(`${slug}.${params.domain}`)
}

export const checks = { showId: digitsRegex, host: isShowHost }

// The feeds and sites hosts name a show by its id in the first segment, and the rss host behind
// `/shows/`. Any other host is a show's.
const pages = urlRows([
  { key: 'feed', main: '{scheme}://feeds.libsyn.com/{showId}{/tail*}' },
  { key: 'feed', main: '{scheme}://rss.libsyn.com/shows/{showId}{/tail*}' },
  { key: 'site', main: '{scheme}://sites.libsyn.com/{showId}{/tail*}' },
  { key: 'podcast', main: '{scheme}://{slug}.{domain}{/tail*}', checks: { slug: isShowLabel } },
])

export const libsyn = definePageUrls(pages, { hosts, checks })
