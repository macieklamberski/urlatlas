import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { dotlessRegex } from '../../utils/urls.js'

// A section opens only without a slash at the end, and an article is linked only with one, so the
// slash tells `/news/features` from `/news/holiday-lights/`.
const pages = urlRows([
  {
    key: 'topic',
    main: '{scheme}://{host}/topics/{topic}/',
    aliases: ['{scheme}://{host}/topics/{topic}', '{scheme}://{host}/topics/{topic}/index.rss'],
  },
  {
    key: 'profile',
    main: '{scheme}://{host}/profiles/{profile}',
    aliases: ['{scheme}://{host}/profiles/{profile}/index.rss'],
  },
  {
    key: 'site',
    main: '{scheme}://{host}',
    aliases: ['{scheme}://{host}/api/rss/content.rss', '{scheme}://{host}/api/rss/all.rss'],
  },
  { key: 'site', main: '{scheme}://{host}{/section*}/{article}/' },
  {
    key: 'section',
    main: '{scheme}://{host}{/section*}',
    aliases: ['{scheme}://{host}{/section*}/index.rss'],
    checks: { section: dotlessRegex },
  },
])

export const metroPublisher = definePageUrls(pages)
