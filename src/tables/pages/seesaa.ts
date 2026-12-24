import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { getBrandDomainCheck } from '../../utils/urls.js'

export const hosts = {
  tenant: [getBrandDomainCheck('seesaa'), 'iiblog.jp', 'sokuho.org', 'stablo.jp', 'xblog.jp'],
}

const pages = urlRows([{ key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' }])

export const seesaa = definePageUrls(pages, { hosts })
