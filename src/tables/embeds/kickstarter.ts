import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// A project's card and its pitch video are each a widget page of their own.
const embeds = embedRows([
  {
    key: 'card',
    main: 'https://www.kickstarter.com/projects/{creator}/{project}/widget/card.html',
    page: { main: 'https://www.kickstarter.com/projects/{creator}/{project}' },
  },
  {
    key: 'video',
    main: 'https://www.kickstarter.com/projects/{creator}/{project}/widget/video.html',
    page: { main: 'https://www.kickstarter.com/projects/{creator}/{project}' },
  },
])

// A widget keeps no parameter, as the `v=2` a copied snippet carries.
const embedOptions = {
  isQueryKept: false,
  lenient: { hostWww: true, slashRun: true, trailingSlash: true },
}

export const kickstarter = defineEmbedUrls(embeds, embedOptions)
