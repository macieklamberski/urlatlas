import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['podcast.ausha.co', 'smartlink.ausha.co'] }

// A show's page and its episodes sit under the show's slug.
const pages = urlRows([{ key: 'show', main: '{scheme}://{host}/{show}{/tail*}' }])

export const ausha = definePageUrls(pages, { hosts })
