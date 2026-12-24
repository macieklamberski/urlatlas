import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = {
  exact: ['shows.acast.com', 'play.acast.com', 'embed.acast.com', 'player.acast.com'],
}

// The embed code writes `$` in front of the slug, so `$` is no slug.
export const slugRegex = /^[^$].*$/

// play.acast.com answers 302 to shows.acast.com and keeps the slug behind /s/. player.acast.com
// answers 302 to embed.acast.com, whose embed code writes `/$/{slug}/{episode}`, so `$` is no slug.
// The two feed hosts name the show too, so a feed URL reads as its show.
const pages = urlRows([
  {
    key: 'show',
    main: '{scheme}://play.acast.com/s/{slug}{/tail*}',
    aliases: ['{scheme}://play.acast.com/$/s/{slug}{/tail*}'],
  },
  {
    key: 'show',
    main: '{scheme}://shows.acast.com/$/{slug}{/tail*}',
    aliases: [
      '{scheme}://embed.acast.com/$/{slug}{/tail*}',
      '{scheme}://player.acast.com/$/{slug}{/tail*}',
    ],
  },
  {
    key: 'show',
    main: '{scheme}://shows.acast.com/{slug}{/tail*}',
    aliases: [
      '{scheme}://embed.acast.com/{slug}{/tail*}',
      '{scheme}://player.acast.com/{slug}{/tail*}',
      '{scheme}://feeds.acast.com/public/shows/{slug}',
      '{scheme}://rss.acast.com/{slug}',
    ],
    checks: { slug: slugRegex },
  },
])

export const acast = definePageUrls(pages)
