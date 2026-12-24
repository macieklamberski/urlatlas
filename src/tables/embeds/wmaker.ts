import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

const checks = { id: digitsRegex }

// WMaker serves each site on the publisher's own domain, and an article's video plays on
// `/embed/{id}/` of that site, the id being the article's. The article is `{slug}_a{id}.html`, at
// the top or under a section, and names the same video.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://{host}/embed/{id}/',
    aliases: ['{scheme}://{host}/{+path}_a{id}.html'],
  },
])

// A site is read on any host.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const wmaker = defineEmbedUrls(embeds, embedOptions)
