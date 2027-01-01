import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { exact: ['zestedesavoir.com', 'www.zestedesavoir.com'] }

const checks = { topicId: digitsRegex, contentId: digitsRegex }

// The feeds of a tag and of a forum name it by a number that only the markup of its page holds, so
// a feed with one reads as the page of all forums. `/articles/` and `/tutoriels/` redirect to the
// library without their kind.
const pages = urlRows([
  { key: 'tag', main: '{scheme}://zestedesavoir.com/forums/sujets/tag/{tag}/' },
  { key: 'topic', main: '{scheme}://zestedesavoir.com/forums/sujet/{topicId}{/tail*}' },
  {
    key: 'forums',
    main: '{scheme}://zestedesavoir.com/forums/',
    aliases: [
      '{scheme}://zestedesavoir.com/forums/flux/sujets/rss/',
      '{scheme}://zestedesavoir.com/forums/flux/sujets/atom/',
      '{scheme}://zestedesavoir.com/forums/flux/messages/rss/',
      '{scheme}://zestedesavoir.com/forums/flux/messages/atom/',
    ],
  },
  { key: 'forum', main: '{scheme}://zestedesavoir.com/forums/{category}/{forum}/' },
  {
    key: 'articles',
    main: '{scheme}://zestedesavoir.com/bibliotheque/?type=article',
    aliases: [
      '{scheme}://zestedesavoir.com/articles/',
      '{scheme}://zestedesavoir.com/articles/flux/rss/',
      '{scheme}://zestedesavoir.com/articles/flux/atom/',
    ],
  },
  {
    key: 'tutorials',
    main: '{scheme}://zestedesavoir.com/bibliotheque/?type=tutorial',
    aliases: [
      '{scheme}://zestedesavoir.com/tutoriels/',
      '{scheme}://zestedesavoir.com/tutoriels/flux/rss/',
      '{scheme}://zestedesavoir.com/tutoriels/flux/atom/',
    ],
  },
  {
    key: 'opinions',
    main: '{scheme}://zestedesavoir.com/billets/',
    aliases: [
      '{scheme}://zestedesavoir.com/billets/flux/rss/',
      '{scheme}://zestedesavoir.com/billets/flux/atom/',
    ],
  },
  { key: 'articles', main: '{scheme}://zestedesavoir.com/articles/{contentId}{/tail*}' },
  { key: 'tutorials', main: '{scheme}://zestedesavoir.com/tutoriels/{contentId}{/tail*}' },
  { key: 'opinions', main: '{scheme}://zestedesavoir.com/billets/{contentId}{/tail*}' },
  {
    key: 'site',
    main: '{scheme}://zestedesavoir.com',
    aliases: [
      '{scheme}://zestedesavoir.com/bibliotheque{/tail*}',
      '{scheme}://zestedesavoir.com/bibliotheque/?type={type}',
      '{scheme}://zestedesavoir.com/bibliotheque/?type=',
    ],
  },
])

export const zesteDeSavoir = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})
