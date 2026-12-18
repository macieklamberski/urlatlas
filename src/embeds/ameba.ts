import { hosts } from '../pages/ameblo.js'
import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// The movie player lives on a host of its own.
const embedHosts = { exact: [...hosts.exact, 'static.blog-video.jp'] }

// An entry ID and an image ID are digits, which is where an image page's two IDs split.
const checks = { entryId: digitsRegex, imageId: digitsRegex }

// The movie player plays a video uploaded into a post by its key in `v`, and answers 301 from
// http. The reblog card shows an entry, which Ameba calls a post, and the image page one image of
// an entry. The post's own page and the image's own page name the same item. Each answers 404 to
// its route words in capitals and the same page from a trailing slash.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://static.blog-video.jp/?v={id}',
    aliases: ['{scheme}://static.blog-video.jp/?v={id}'],
  },
  {
    key: 'entry',
    main: 'https://ameblo.jp/s/embed/reblog-card/{username}/entry-{entryId}.html',
    aliases: [
      '{scheme}://{host}/s/embed/reblog-card/{username}/entry-{entryId}.html',
      '{scheme}://{host}/{username}/entry-{entryId}.html',
    ],
    page: { main: 'https://ameblo.jp/{username}/entry-{entryId}.html' },
  },
  {
    key: 'image',
    main: 'https://ameblo.jp/p/embed/{username}/image-{entryId}-{imageId}.html',
    aliases: [
      '{scheme}://{host}/p/embed/{username}/image-{entryId}-{imageId}.html',
      '{scheme}://{host}/{username}/image-{entryId}-{imageId}.html',
    ],
    page: { main: 'https://ameblo.jp/{username}/image-{entryId}-{imageId}.html' },
  },
])

const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const ameba = defineEmbedUrls(embeds, embedOptions)
