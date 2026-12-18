import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { wordRegex } from '../utils/urls.js'

// The mobile host and www answer 301 onto imgur.com. `i.imgur.com` serves files and names a post
// only through its gifv page.
const embedHosts = { exact: ['imgur.com', 'm.imgur.com', 'i.imgur.com'] }

// A post id is word characters, which ends it at the hyphen behind a slug and refuses a file name.
const checks = { id: wordRegex }

// The embed script frames a post on `/{id}/embed` and an album on `/a/{id}/embed`. A gallery or tag
// page names an album, behind a slug or not, and `/topic/` answers 301 onto `/t/`. A subreddit
// gallery page answers 301 onto the image, and the retired gifv frame on `i.imgur.com` names the
// image too. The route words answer 301 to the home page in capitals.
const embeds = embedRows([
  {
    key: 'album',
    main: 'https://imgur.com/a/{id}/embed',
    aliases: [
      '{scheme}://{host}/a/{id}/embed',
      '{scheme}://{host}/a/{slug}-{id}',
      '{scheme}://{host}/a/{id}',
      '{scheme}://{host}/gallery/{slug}-{id}',
      '{scheme}://{host}/gallery/{id}',
      '{scheme}://{host}/t/{tag}/{slug}-{id}',
      '{scheme}://{host}/t/{tag}/{id}',
      '{scheme}://{host}/topic/{tag}/{slug}-{id}',
      '{scheme}://{host}/topic/{tag}/{id}',
    ],
    page: { main: 'https://imgur.com/a/{id}' },
  },
  {
    key: 'image',
    main: 'https://imgur.com/{id}/embed',
    aliases: [
      '{scheme}://{host}/{id}/embed',
      '{scheme}://{host}/r/{subreddit}/{id}',
      '{scheme}://{host}/{id}',
      '{scheme}://i.imgur.com/{id}.gifv',
    ],
    page: { main: 'https://imgur.com/{id}' },
  },
])

const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { ampersandEntity: true, hostWww: true, trailingSlash: true },
}

export const imgur = defineEmbedUrls(embeds, embedOptions)
