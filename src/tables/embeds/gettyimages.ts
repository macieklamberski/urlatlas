import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The embed is the image's id behind `/embed/`, signed for one publisher in its query. The route
// word answers in lowercase only, `/EMBED/` with 404, and the path with a trailing slash 400.
const embeds = embedRows([
  {
    key: 'image',
    main: 'https://embed.gettyimages.com/embed/{id}{?query*}',
    page: { main: 'https://www.gettyimages.com/detail/{id}' },
  },
])

// Getty signs every pair in front of `sig`, in the order written, display flags such as
// `viewMoreLink` included: the embed answers 400 to the query without one. So an embed keeps its
// whole query as written. It keeps no fragment. Posts carry the snippet escaped twice, as
// `&amp;tld=`, which reads as `&tld=`.
const embedOptions = {
  isFragmentKept: false,
  lenient: { ampersandEntity: true, textCase: true, trailingSlash: true },
}

export const gettyimages = defineEmbedUrls(embeds, embedOptions)
