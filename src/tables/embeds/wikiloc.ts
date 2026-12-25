import { isLocale } from 'trousse'
import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// A trail id is a number, which tells it from the slug in front of it on the trail's page.
const checks = { language: isLocale, id: digitsRegex }

// The host sets the map's language and its default units: `es.` writes kilometres and `www.`
// miles. The apex answers 301 to www. `spatialArtifacts.do` is the older embed of the same trail,
// and without `event=view` it refuses a frame. `view.do` answers 301 to the trail's page, whose
// activity route and slug follow the host's language. The route words answer in the case written
// here alone.
const embeds = embedRows([
  {
    key: 'trail',
    main: 'https://{language}.wikiloc.com/wikiloc/embedv2.do?id={id}',
    aliases: ['https://{language}.wikiloc.com/wikiloc/spatialArtifacts.do?id={id}'],
    page: {
      main: 'https://{language}.wikiloc.com/wikiloc/view.do?id={id}',
      aliases: ['https://{language}.wikiloc.com/{activity}/{slug}-{id}{/tail*}'],
    },
  },
  {
    key: 'trail',
    main: 'https://www.wikiloc.com/wikiloc/embedv2.do?id={id}',
    aliases: ['https://www.wikiloc.com/wikiloc/spatialArtifacts.do?id={id}'],
    page: {
      main: 'https://www.wikiloc.com/wikiloc/view.do?id={id}',
      aliases: ['https://www.wikiloc.com/{activity}/{slug}-{id}{/tail*}'],
    },
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { ampersandEntity: true, hostWww: true, textCase: true, trailingSlash: true },
}

export const wikiloc = defineEmbedUrls(embeds, embedOptions)
