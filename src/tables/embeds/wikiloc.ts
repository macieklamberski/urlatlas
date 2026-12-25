import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// Every language host of wikiloc.com, as `es.` and `ca.`, serves the same routes, and the apex
// answers 301 to www.
const hosts = { subdomain: ['wikiloc.com'] }

// A trail id is a number, which tells it from the slug in front of it on the trail's page.
const checks = { id: digitsRegex }

// The host sets the map's language and its units: `es.` writes kilometres and `www.` miles.
// `spatialArtifacts.do` is the older embed of the same trail, and without `event=view` it refuses
// a frame. `view.do` answers 301 to the trail's page, whose activity route and slug follow the
// host's language. The route words answer in the case written here alone.
const embeds = embedRows([
  {
    key: 'trail',
    main: 'https://{host}/wikiloc/embedv2.do?id={id}',
    aliases: ['{scheme}://{host}/wikiloc/spatialArtifacts.do?id={id}'],
    page: {
      main: 'https://{host}/wikiloc/view.do?id={id}',
      aliases: ['{scheme}://{host}/{activity}/{slug}-{id}'],
    },
  },
  // The app's share link names no language host.
  {
    key: 'trail',
    main: 'https://www.wikiloc.com/wikiloc/embedv2.do?id={id}',
    aliases: ['https://loc.wiki/t/{id}'],
    page: { main: 'https://www.wikiloc.com/wikiloc/view.do?id={id}' },
  },
])

const embedOptions = {
  hosts,
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const wikiloc = defineEmbedUrls(embeds, embedOptions)
