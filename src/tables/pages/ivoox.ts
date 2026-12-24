import { isLocale } from 'trousse'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex, getRegionHostCheck } from '../../utils/urls.js'

// A country host, as `de.ivoox.com` or `mx.ivoox.com`, serves the paths of `www`: a show's feed
// redirects to the feed host, and a group's or playlist's answers with the same bytes. A show's or
// episode's page redirects to its `www` page.
const countryHostCheck = getRegionHostCheck('ivoox.com')

export const hosts = { exact: ['ivoox.com', 'www.ivoox.com', countryHostCheck] }

// The tables read `{host}` as a country host alone, so a build never writes one.
export const countryHosts = { exact: [countryHostCheck] }

export const checks = { locale: isLocale }

// A show's page ends in `_sq_f{podcastId}_{page}.html` and an episode's in
// `_rf_{episodeId}_{page}.html`, under any slug.
const pages = urlRows([
  {
    key: 'podcast',
    main: '{scheme}://www.ivoox.com/{slug}_sq_f{podcastId}_{page}.html',
    aliases: [
      '{scheme}://www.ivoox.com/{locale}/{slug}_sq_f{podcastId}_{page}.html',
      '{scheme}://{host}/{slug}_sq_f{podcastId}_{page}.html',
      '{scheme}://{host}/{locale}/{slug}_sq_f{podcastId}_{page}.html',
    ],
    checks: { podcastId: digitsRegex, page: digitsRegex },
  },
  {
    key: 'episode',
    main: '{scheme}://www.ivoox.com/{slug}_rf_{episodeId}_{page}.html',
    aliases: [
      '{scheme}://www.ivoox.com/{locale}/{slug}_rf_{episodeId}_{page}.html',
      '{scheme}://{host}/{slug}_rf_{episodeId}_{page}.html',
      '{scheme}://{host}/{locale}/{slug}_rf_{episodeId}_{page}.html',
    ],
    checks: { episodeId: digitsRegex, page: digitsRegex },
  },
])

export const ivoox = definePageUrls(pages, {
  hosts: countryHosts,
  checks,
  lenient: { textCase: true },
})
