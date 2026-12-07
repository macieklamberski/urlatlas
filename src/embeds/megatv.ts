import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { sixOrMoreDigitsRegex } from '../utils/urls.js'

// A post under six digits predates the player plugin and plays under an unprefixed `38…` id, and
// `2020` before it plays a fallback episode: post 32750 plays as `?p=38587075`, not `?p=202032750`.
const checks = { post: sixOrMoreDigitsRegex }

// The player answers 200 for any `p` and plays another post's video for an unknown one. The apex
// and `/embed?p=` answer 301 onto the player. The route word and the query name in another case
// answer 404 and 405. The player plugin writes `2020` before the post's own id, and `?p={post}`
// answers 301 onto the article. An id without the prefix maps onto no post the URL can name.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://www.megatv.com/embed/?p=2020{post}',
    page: 'https://www.megatv.com/?p={post}',
  },
  {
    key: 'video',
    main: 'https://www.megatv.com/embed/?p={id}',
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const megatv = defineEmbedUrls(embeds, embedOptions)
