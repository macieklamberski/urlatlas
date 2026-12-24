import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { dotlessRegex } from '../../utils/urls.js'

// A page's slug holds no dot, which refuses the Flash loader `/bin/preziloader.swf`.
const checks = { slug: dotlessRegex }

// A presentation's share token is 20 letters and digits, and a classic id 12 characters. The
// length picks the page: a share token's page is `/view/{id}/` and a classic id's `/p/{id}/`, and
// each answers 404 for the other.
const shareTokenRegex = /^[\da-z]{20}$/i

// The shape a classic id has, for the route that a site page, as `/p/edit/{id}/`, shares with it.
const classicIdRegex = /^[\da-z_-]{12}$/

// A Prezi Video plays on `/v/embed/{id}/`, and its page is `/v/view/{id}/`. A presentation id is a
// classic id or a share token, and `/p/{id}/embed` and `/view/{id}/embed` play either with the
// same bytes. The retired `/embed/{id}/` frame plays it too, and `/p/embed/{id}/` asks for a login.
// A classic id's page `/p/{id}/`, with a slug or none, answers 308 onto `/{id}/{slug}/`. A Prezi
// Design plays on `/i/embed/{id}`, which its loader writes on the `prezi-nocookies.com` host, and
// its page `/i/{id}/` answers 404. The embeds answer 301 from www and 200 behind a trailing slash.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://prezi.com/v/embed/{id}/',
    page: { main: 'https://prezi.com/v/view/{id}/' },
  },
  {
    key: 'presentation',
    main: 'https://prezi.com/p/{id}/embed',
    aliases: [
      'https://prezi.com/view/{id}/embed',
      'https://prezi.com/p/embed/{id}/',
      'https://prezi.com/embed/{id}/',
      'https://prezi.com/view/{id}/',
    ],
    checks: { id: shareTokenRegex },
    page: { main: 'https://prezi.com/view/{id}/' },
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
    page: { main: 'https://prezi.com/p/{id}/' },
  },
  {
    key: 'presentation',
    main: 'https://prezi.com/p/{id}/embed',
    checks: { id: classicIdRegex },
    page: { main: 'https://prezi.com/p/{id}/', aliases: ['https://prezi.com/p/{id}/{slug}/'] },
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
