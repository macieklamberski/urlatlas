import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { slugIdRegex } from '../../utils/urls.js'

// The first segment is a region, as `us` or `fr`, or the kind of the page. An article has none, and
// is named by its slug and its id. A topic under a region redirects to the one without it.
const pages = urlRows([
  {
    key: 'topic',
    main: '{scheme}://theconversation.com/topics/{topic}',
    aliases: [
      '{scheme}://theconversation.com/topics/{topic}/articles.atom',
      '{scheme}://theconversation.com/{region}/topics/{topic}',
      '{scheme}://theconversation.com/{region}/topics/{topic}/articles.atom',
    ],
  },
  {
    key: 'institution',
    main: '{scheme}://theconversation.com/institutions/{institution}',
    aliases: ['{scheme}://theconversation.com/institutions/{institution}{/tail*}'],
  },
  {
    key: 'author',
    main: '{scheme}://theconversation.com/profiles/{author}',
    aliases: ['{scheme}://theconversation.com/profiles/{author}{/tail*}'],
  },
  {
    key: 'column',
    main: '{scheme}://theconversation.com/columns/{column}',
    aliases: ['{scheme}://theconversation.com/columns/{column}.atom'],
  },
  {
    key: 'home',
    main: '{scheme}://theconversation.com',
    aliases: ['{scheme}://theconversation.com/articles.atom'],
  },
  {
    key: 'article',
    main: '{scheme}://theconversation.com/{article}',
    checks: { article: slugIdRegex },
  },
  {
    key: 'region',
    main: '{scheme}://theconversation.com/{region}',
    aliases: [
      '{scheme}://theconversation.com/{region}/feeds',
      '{scheme}://theconversation.com/{region}/articles.atom',
      '{scheme}://theconversation.com/{region}/home-page.atom',
    ],
  },
  {
    key: 'section',
    main: '{scheme}://theconversation.com/{region}/{section}',
    aliases: [
      '{scheme}://theconversation.com/{region}/{section}/articles.atom',
      '{scheme}://theconversation.com/{region}/{section}/news.atom',
      '{scheme}://theconversation.com/{region}/{section}/articles',
    ],
  },
])

export const theConversation = definePageUrls(pages, {
  lenient: { textCase: true, trailingSlash: true },
})
