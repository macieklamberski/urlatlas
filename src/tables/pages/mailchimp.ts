import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['campaign-archive.com'] }

// The archive page and its feed name their list in `id`. On any other page `id` names one campaign.
const pages = urlRows([
  {
    key: 'archive',
    main: '{scheme}://{host}/home?u={userId}&id={listId}',
    aliases: ['{scheme}://{host}/feed?u={userId}&id={listId}'],
  },
  { key: 'campaign', main: '{scheme}://{host}{/tail*}?u={userId}&id={campaignId}' },
])

export const mailchimp = definePageUrls(pages, {
  hosts,
  lenient: { trailingSlash: true, textCase: true },
})
