import { isHostOf } from 'trousse'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['podcloud.fr'], tenant: ['lepodcast.fr'] }

// The site's own host is no show, with its www or without.
const isShowHost = (host: string): boolean => {
  return !isHostOf(`https://${host}`, ['podcloud.fr', 'www.podcloud.fr'])
}

export const showChecks = { host: isShowHost }

// podcloud.fr names a show by the label of its own host.
const pages = urlRows([
  { key: 'show', main: '{scheme}://{host}{/tail*}', checks: showChecks },
  { key: 'show', main: '{scheme}://podcloud.fr/podcast/{show}{/tail*}' },
])

export const podcloud = definePageUrls(pages, { hosts })
