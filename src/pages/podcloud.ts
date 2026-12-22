import { isHostOf } from 'trousse'
import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['podcloud.fr'], tenant: ['lepodcast.fr'] }

const isShowHost = (host: string): boolean => {
  return !isHostOf(`https://${host}`, hosts.exact)
}

export const showChecks = { host: isShowHost }

// podcloud.fr names a show by the label of its own host.
const pages = urlRows([
  { key: 'show', main: '{scheme}://{host}{/tail*}', checks: showChecks },
  { key: 'show', main: '{scheme}://podcloud.fr/podcast/{show}{/tail*}' },
])

export const podcloud = definePageUrls(pages, { hosts })
