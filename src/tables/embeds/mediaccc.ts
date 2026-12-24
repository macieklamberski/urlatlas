import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// `app.media.ccc.de` serves the same player on the same paths.
const embedHosts = { exact: ['media.ccc.de', 'app.media.ccc.de'] }

// The player starts at the second its fragment names as `#t=`.
const checks = { t: digitsRegex }

// The oEmbed answer writes the player `/v/{slug}/oembed`, and the talk page names the same talk.
// The player reads its deep link from the fragment: where it starts as `#t=`, and the settings
// a share link writes behind it, as `#t=754&l=deu&s=eng`, which the main URL keeps as written. A
// fragment a row does not write passes through. The server answers 404 to the route words and the
// slug in another case.
const embeds = embedRows([
  {
    key: 'talk',
    main: 'https://media.ccc.de/v/{slug}/oembed#t={t}&{+options}',
    aliases: [
      '{scheme}://{host}/v/{slug}/oembed#t={t}&{+options}',
      '{scheme}://{host}/v/{slug}#t={t}&{+options}',
    ],
    page: { main: 'https://media.ccc.de/v/{slug}' },
  },
  {
    key: 'talk',
    main: 'https://media.ccc.de/v/{slug}/oembed#t={t}',
    aliases: ['{scheme}://{host}/v/{slug}/oembed#t={t}', '{scheme}://{host}/v/{slug}#t={t}'],
    page: { main: 'https://media.ccc.de/v/{slug}' },
  },
  {
    key: 'talk',
    main: 'https://media.ccc.de/v/{slug}/oembed',
    aliases: ['{scheme}://{host}/v/{slug}/oembed', '{scheme}://{host}/v/{slug}'],
    page: { main: 'https://media.ccc.de/v/{slug}' },
  },
])

const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const mediaccc = defineEmbedUrls(embeds, embedOptions)
