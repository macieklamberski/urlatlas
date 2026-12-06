import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// `abcnews.go.com` is the host the embed snippet wrote for years, and it answers 301 onto
// `abcnews.com` with the path and query kept.
const embedHosts = { exact: ['abcnews.com', 'abcnews.go.com'] }

// A clip id is digits, which ends it at the hyphen behind a slug and keeps the player route out of
// the clip page's row.
const checks = { id: digitsRegex }

// The site's own script builds the player as `abcnews.com/video/embed?id={id}`. The clip's page
// names the same clip, and a page under a section with a slug answers 301 onto it.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://abcnews.com/video/embed?id={id}',
    aliases: [
      '{scheme}://{host}/video/embed?id={id}',
      '{scheme}://{host}/video/{id}',
      '{scheme}://{host}/{section}/video/{slug}-{id}',
    ],
    page: 'https://abcnews.com/video/{id}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const abcnews = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
