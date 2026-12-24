import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { wordRegex } from '../../utils/urls.js'

// An app key of the retired route starts with a plus, as `+754a`.
const appKeyRegex = /^\+\w+$/

// A media item's short code has no hyphen, so a slug behind it is cut off.
const checks = { code: wordRegex, app: appKeyRegex }

// The player names the org and the item's short code, and reads `t` as the start position. The
// item's page names the same item. The retired app route answers 301 onto the org's player, and the
// app key does not map to the org offline, so its row keeps it. Its lightbox answers 301 onto the
// item's page. The `subspla.sh` share link names the item by its code alone, and answers 302 onto
// the item's page with or without the plus the app route writes before it.
const embeds = embedRows([
  {
    key: 'media',
    main: 'https://subsplash.com/u/{org}/media/embed/d/{code}{?t}',
    aliases: [
      'https://subsplash.com/u/{org}/media/d/{code}',
      'https://subsplash.com/u/{org}/media/d/{code}-{slug}',
    ],
    page: { main: 'https://subspla.sh/{code}' },
  },
  {
    key: 'media',
    main: 'https://subsplash.com/{app}/embed/mi/+{item}',
    aliases: ['https://subsplash.com/{app}/lb/mi/+{item}'],
    page: { main: 'https://subspla.sh/{item}' },
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const subsplash = defineEmbedUrls(embeds, embedOptions)
