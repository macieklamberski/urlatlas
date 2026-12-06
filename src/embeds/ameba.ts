import { hosts } from '../platforms/ameblo.js'
import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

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
    page: 'https://ameblo.jp/{username}/entry-{entryId}.html',
  },
  {
    key: 'image',
    main: 'https://ameblo.jp/p/embed/{username}/image-{entryId}-{imageId}.html',
    aliases: [
      '{scheme}://{host}/p/embed/{username}/image-{entryId}-{imageId}.html',
      '{scheme}://{host}/{username}/image-{entryId}-{imageId}.html',
    ],
    page: 'https://ameblo.jp/{username}/image-{entryId}-{imageId}.html',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  hosts,
  checks,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const ameba = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
