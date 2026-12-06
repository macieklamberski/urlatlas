import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// threads.com answers 301 onto www, and threads.net serves the same frame without a redirect.
const embedHosts = { exact: ['threads.com', 'threads.net'] }

// The frame is the permalink with `/embed/` appended, and it plays the post for any handle in its
// path, so the short `/t/{id}` permalink names the same post. The post page names it too. The
// route words answer 404 in capitals, but `/EMBED/` serves the same frame.
const embeds = embedRows([
  {
    key: 'post',
    main: 'https://www.threads.com/@{handle}/post/{id}/embed/',
    aliases: [
      '{scheme}://{host}/@{handle}/post/{id}/embed/',
      '{scheme}://{host}/@{handle}/post/{id}/EMBED/',
      '{scheme}://{host}/@{handle}/post/{id}',
    ],
    page: 'https://www.threads.com/@{handle}/post/{id}',
  },
  {
    key: 'post',
    main: 'https://www.threads.com/t/{id}/embed/',
    aliases: ['{scheme}://{host}/t/{id}/embed/', '{scheme}://{host}/t/{id}'],
    page: 'https://www.threads.com/t/{id}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  hosts: embedHosts,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const threads = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
