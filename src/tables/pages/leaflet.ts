import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['leaflet.pub'], tenant: ['leaflet.pub'] }

const isPublicationHost = (host: string): boolean => {
  return host !== 'leaflet.pub'
}

export const checks = { host: isPublicationHost, did: /^did:.+$/ }

// A publication is on a host of its own, and on `leaflet.pub` under the DID of its author.
const pages = urlRows([
  {
    key: 'publication',
    main: '{scheme}://leaflet.pub/lish/{did}/{publicationId}',
    aliases: ['{scheme}://leaflet.pub/lish/{did}/{publicationId}{/tail*}'],
  },
  {
    key: 'publication',
    main: '{scheme}://{host}/',
    aliases: ['{scheme}://{host}{/tail*}'],
  },
])

export const leaflet = definePageUrls(pages, { hosts, checks })
