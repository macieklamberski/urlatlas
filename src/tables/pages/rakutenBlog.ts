import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { dotlessRegex } from '../../utils/urls.js'

export const hosts = { exact: ['plaza.rakuten.co.jp'] }

// A blog name carries no dot, so a dotted segment such as robots.txt is a file of the site.
export const checks = { username: dotlessRegex }

const pages = urlRows([{ key: 'blog', main: '{scheme}://plaza.rakuten.co.jp/{username}{/tail*}' }])

export const rakutenBlog = definePageUrls(pages, { checks })
