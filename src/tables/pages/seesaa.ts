import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { getBrandDomainCheck } from '../../utils/urls.js'

export const hosts = {
  tenant: [
    getBrandDomainCheck('seesaa'),
    'gurume.net',
    'iiblog.jp',
    'ryokou.me',
    'sokuho.org',
    'stablo.jp',
    'xblog.jp',
    'yarikomi.org',
  ],
}

const pages = urlRows([{ key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' }])

export const seesaa = definePageUrls(pages, { hosts })
