import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { hexOrHyphenRegex } from '../../utils/urls.js'

export const hosts = { exact: ['player.soundon.fm'] }

// The embed player names the podcast in its query, and the feed host in its path. A podcast id is
// hex digits and hyphens.
const pages = urlRows([
  {
    key: 'podcast',
    main: '{scheme}://player.soundon.fm/p/{podcastId}{/tail*}',
    aliases: [
      '{scheme}://player.soundon.fm/embed?podcast={podcastId}',
      '{scheme}://feeds.soundon.fm/podcasts/{podcastId}.xml',
    ],
    checks: { podcastId: hexOrHyphenRegex },
  },
])

export const soundon = definePageUrls(pages, { lenient: { trailingSlash: true, textCase: true } })
