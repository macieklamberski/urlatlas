import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// instagram.com answers 301 onto www, and instagr.am is the short host the pre-2013 snippets carry.
const postHosts = { exact: ['www.instagram.com', 'instagram.com', 'instagr.am'] }

// Feeds carry `/p//embed` with no code, which would read as a post named `embed`.
const shortcodeRegex = /^(?!embed$).+$/i

// The embed is the post's page with `/embed/`, and `/embed/captioned/` renders the post's text
// under it. A post and a reel share one shortcode space, and the embed keeps the route, as the
// share dialog writes it. A post's or a reel's page names the same post, with or without its
// account in front, and `/reels/` is the plural spelling of the reel. `tv` is the retired IGTV
// route, and its videos play under `/p/`. The embed plays without the trailing slash, and its route
// words are lowercase only. The account's page, `/{handle}/`, is the author's profile.
const embeds = embedRows([
  {
    key: 'post',
    main: 'https://www.instagram.com/p/{shortcode}/embed/',
    aliases: [
      '{scheme}://{host}/p/{shortcode}/embed/',
      '{scheme}://{host}/p/{shortcode}/',
      '{scheme}://{host}/{handle}/p/{shortcode}/embed/',
      '{scheme}://{host}/{handle}/p/{shortcode}/',
      '{scheme}://{host}/tv/{shortcode}/embed/',
      '{scheme}://{host}/tv/{shortcode}/',
      '{scheme}://{host}/{handle}/tv/{shortcode}/embed/',
      '{scheme}://{host}/{handle}/tv/{shortcode}/',
    ],
    page: { main: 'https://www.instagram.com/p/{shortcode}/' },
    profile: { main: 'https://www.instagram.com/{handle}/' },
  },
  {
    key: 'post',
    variant: 'captioned',
    main: 'https://www.instagram.com/p/{shortcode}/embed/captioned/',
    aliases: [
      '{scheme}://{host}/p/{shortcode}/embed/captioned/',
      '{scheme}://{host}/{handle}/p/{shortcode}/embed/captioned/',
      '{scheme}://{host}/tv/{shortcode}/embed/captioned/',
      '{scheme}://{host}/{handle}/tv/{shortcode}/embed/captioned/',
    ],
    page: { main: 'https://www.instagram.com/p/{shortcode}/' },
    profile: { main: 'https://www.instagram.com/{handle}/' },
  },
  {
    key: 'reel',
    main: 'https://www.instagram.com/reel/{shortcode}/embed/',
    aliases: [
      '{scheme}://{host}/reel/{shortcode}/embed/',
      '{scheme}://{host}/reel/{shortcode}/',
      '{scheme}://{host}/{handle}/reel/{shortcode}/embed/',
      '{scheme}://{host}/{handle}/reel/{shortcode}/',
      '{scheme}://{host}/reels/{shortcode}/embed/',
      '{scheme}://{host}/reels/{shortcode}/',
      '{scheme}://{host}/{handle}/reels/{shortcode}/embed/',
      '{scheme}://{host}/{handle}/reels/{shortcode}/',
    ],
    page: { main: 'https://www.instagram.com/reel/{shortcode}/' },
    profile: { main: 'https://www.instagram.com/{handle}/' },
  },
  {
    key: 'reel',
    variant: 'captioned',
    main: 'https://www.instagram.com/reel/{shortcode}/embed/captioned/',
    aliases: [
      '{scheme}://{host}/reel/{shortcode}/embed/captioned/',
      '{scheme}://{host}/{handle}/reel/{shortcode}/embed/captioned/',
      '{scheme}://{host}/reels/{shortcode}/embed/captioned/',
      '{scheme}://{host}/{handle}/reels/{shortcode}/embed/captioned/',
    ],
    page: { main: 'https://www.instagram.com/reel/{shortcode}/' },
    profile: { main: 'https://www.instagram.com/{handle}/' },
  },
])

// An embed keeps no parameter its rows do not name, and no fragment: the loader's query and hash
// describe the page it ran on.
const embedOptions = {
  hosts: postHosts,
  checks: { shortcode: shortcodeRegex },
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const instagram = defineEmbedUrls(embeds, embedOptions)
