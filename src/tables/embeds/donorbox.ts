import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { slashlessRegex } from '../../utils/urls.js'

const checks = { slug: slashlessRegex }

// The campaign page names the same campaign as its form. `amount` prefills the donation,
// `default_interval` picks a one-time or a recurring gift and `language` the form's language. www
// answers 301 onto the apex.
const embeds = embedRows([
  {
    key: 'form',
    main: 'https://donorbox.org/embed/{slug}{?amount,default_interval,language}',
    aliases: ['https://donorbox.org/{slug}{?amount,default_interval,language}'],
    page: { main: 'https://donorbox.org/{slug}' },
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const donorbox = defineEmbedUrls(embeds, embedOptions)
