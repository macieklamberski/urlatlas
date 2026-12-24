import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

const checks = { version: digitsRegex }

// The embed code frames a chart at one published version, and the bare chart path serves the
// latest. A chart ID is case-sensitive: `8SK4Y` answers 404 where `8sk4Y` plays. The loader script
// and the static PNG name the chart without a version. A path without its trailing slash answers
// 307 to the one with it. An unpublished chart's preview carries its token in the fragment. A
// build writes the latest unless it selects the `version` variant. The chart's page on
// `www.datawrapper.de` names no version.
const embeds = embedRows([
  {
    key: 'chart',
    variant: 'latest',
    main: 'https://datawrapper.dwcdn.net/{id}/',
    aliases: [
      'https://datawrapper.dwcdn.net/{id}/embed.js',
      'https://datawrapper.dwcdn.net/{id}/full.png',
    ],
    page: { main: 'https://www.datawrapper.de/_/{id}/' },
  },
  {
    key: 'chart',
    variant: 'version',
    main: 'https://datawrapper.dwcdn.net/{id}/{version}/',
    page: { main: 'https://www.datawrapper.de/_/{id}/' },
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const datawrapper = defineEmbedUrls(embeds, embedOptions)
