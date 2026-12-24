import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// `abcnews.go.com` is the host the embed snippet wrote for years, and it answers 301 onto
// `abcnews.com` with the path and query kept. Good Morning America serves ABC News clips by their
// ABC News id.
const embedHosts = { exact: ['abcnews.com', 'abcnews.go.com', 'goodmorningamerica.com'] }

// A clip id is digits, which ends it at the hyphen behind a slug and keeps the player route out of
// the clip page's row.
const checks = { id: digitsRegex }

// The site's own script builds the player as `abcnews.com/video/embed?id={id}`. The clip's page
// names the same clip, and a page under a section with a slug answers 301 onto it. Good Morning
// America's player writes the id as a segment, which `abcnews.com` answers 404 for.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://abcnews.com/video/embed?id={id}',
    aliases: [
      '{scheme}://{host}/video/embed?id={id}',
      '{scheme}://www.goodmorningamerica.com/video/embed/{id}',
      '{scheme}://{host}/video/{id}',
      '{scheme}://{host}/{section}/video/{slug}-{id}',
    ],
    page: { main: 'https://abcnews.com/video/{id}' },
  },
])

const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const abcnews = defineEmbedUrls(embeds, embedOptions)
