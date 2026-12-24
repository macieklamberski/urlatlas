import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { dotlessRegex } from '../../utils/urls.js'

export const hosts = { exact: ['cnblogs.com', 'www.cnblogs.com'] }

// A username carries no dot: a dotted segment such as skins.aspx is a file of the site.
export const checks = { username: dotlessRegex }

const pages = urlRows([{ key: 'blog', main: '{scheme}://www.cnblogs.com/{username}{/tail*}' }])

export const cnblogs = definePageUrls(pages, { checks })
