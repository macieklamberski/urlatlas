import { isLocaleOrRegion } from 'trousse'
import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex, hexRegex } from '../../utils/urls.js'

// A work id is the illustration's or the novel's number, and the loader's frames add an upload hash
// behind an illustration's.
const checks = { id: digitsRegex, hash: hexRegex, language: isLocaleOrRegion }

// pixiv's oEmbed writes the frame `oembed_iframe.php`. The loader's `embed_mk2.php`, Hatena Blog's
// `fixed.php` and the older `code.php` card name the same work, `code.php` answering 404 for an id
// that still plays. The artwork page names it, under a language or none, and the retired
// `member_illust.php` answers 301 onto it. `type` picks the id space, so a novel is its own row:
// the same frame with `type=novel` draws the novel's card, and its page is `novel/show.php`. The
// route words answer 404 in capitals.
const embeds = embedRows([
  {
    key: 'illust',
    main: 'https://embed.pixiv.net/oembed_iframe.php?type=illust&id={id}',
    aliases: [
      'https://embed.pixiv.net/embed_mk2.php?id={id}_{hash}',
      'https://embed.pixiv.net/code.php?id={id}_{hash}',
      'https://embed.pixiv.net/fixed.php?id={id}',
      '{scheme}://www.pixiv.net/artworks/{id}',
      '{scheme}://www.pixiv.net/{language}/artworks/{id}',
      '{scheme}://www.pixiv.net/member_illust.php?illust_id={id}',
    ],
    page: { main: 'https://www.pixiv.net/artworks/{id}' },
  },
  {
    key: 'novel',
    main: 'https://embed.pixiv.net/oembed_iframe.php?type=novel&id={id}',
    page: { main: 'https://www.pixiv.net/novel/show.php?id={id}' },
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { ampersandEntity: true, hostWww: true },
}

export const pixiv = defineEmbedUrls(embeds, embedOptions)
