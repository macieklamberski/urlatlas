import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { getBrandDomainCheck } from '../../utils/urls.js'

// Seesaa hosts blogs on every domain here. Its help page lists the ones without its name, except
// stablo.jp, whose blogs run on c.seesaa.net.
// See: https://faq.seesaa.net/article/433029723.html.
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
