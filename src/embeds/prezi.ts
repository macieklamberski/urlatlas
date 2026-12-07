import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

// A page's slug holds no dot, which refuses the Flash loader `/bin/preziloader.swf`.
const checks = { slug: dotlessRegex }

// A Prezi Video plays on `/v/embed/{id}/`, and its page is `/v/view/{id}/`. A presentation id is a
// classic id or a share token, and `/p/{id}/embed` and `/view/{id}/embed` play either with the
// same bytes. The retired `/embed/{id}/` frame plays it too, and `/p/embed/{id}/` asks for a login.
// The presentation's page `/p/{id}/` answers 308 onto `/{id}/{slug}/`, and a share token's page is
// `/view/{id}/`. A Prezi Design plays on `/i/embed/{id}`, which its loader writes on the
// `prezi-nocookies.com` host, and its page `/i/{id}/` answers 404. The embeds answer 301 from www
// and 200 behind a trailing slash.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://prezi.com/v/embed/{id}/',
    page: 'https://prezi.com/v/view/{id}/',
  },
  {
    key: 'presentation',
    main: 'https://prezi.com/p/{id}/embed',
    aliases: [
      'https://prezi.com/view/{id}/embed',
      'https://prezi.com/p/embed/{id}/',
      'https://prezi.com/embed/{id}/',
      'https://prezi.com/p/{id}/',
      'https://prezi.com/view/{id}/',
      'https://prezi.com/{id}/{slug}/',
    ],
  },
  {
    key: 'design',
    main: 'https://prezi.com/i/embed/{id}',
    aliases: ['https://prezi-nocookies.com/i/embed/{id}'],
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const prezi = defineEmbedUrls(embeds, embedOptions)
