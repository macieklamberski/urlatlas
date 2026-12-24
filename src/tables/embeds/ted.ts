import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// `embed-ssl.ted.com` answers 301 onto `embed.ted.com`. `ted.com` serves the talk's page.
const hosts = { exact: ['embed.ted.com', 'embed-ssl.ted.com', 'ted.com'] }

// oEmbed writes `embed.ted.com/talks/{slug}`. A short or numeric slug answers 308 onto the full
// one, and `/embed/{slug}` serves the same player. The retired `.html` spelling answers 301 and
// `/talks/lang/{language}/{slug}` 308 onto the player with `language`, which picks the title and
// subtitles. The talk's page names the same talk. Route words read in any case, the slug does not.
// The `.html` spelling on `embed.ted.com` writes its host, or the main URL reads it as the slug.
const embeds = embedRows([
  {
    key: 'talk',
    main: 'https://embed.ted.com/talks/{slug}{?language}',
    aliases: [
      '{scheme}://{host}/talks/lang/{language}/{slug}.html',
      '{scheme}://{host}/talks/lang/{language}/{slug}',
      'https://embed.ted.com/talks/{slug}.html{?language}',
      '{scheme}://{host}/talks/{slug}.html{?language}',
      '{scheme}://{host}/talks/{slug}{?language}',
      '{scheme}://{host}/embed/{slug}{?language}',
    ],
    // The .html alias names www.ted.com, or the main template's longer fixed text reads it first.
    page: {
      main: 'https://www.ted.com/talks/{slug}',
      aliases: ['{scheme}://www.ted.com/talks/{slug}.html', '{scheme}://{host}/talks/{slug}.html'],
    },
  },
])

const embedOptions = {
  hosts,
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const ted = defineEmbedUrls(embeds, embedOptions)
