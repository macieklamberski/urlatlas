import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { dotlessRegex } from '../../utils/urls.js'

export const hosts = { exact: ['journals.openedition.org'] }

// A journal name carries no dot, so a dotted segment such as feed.php is a file of the site.
export const checks = { journal: dotlessRegex }

const pages = urlRows([{ key: 'journal', main: '{scheme}://{host}/{journal}{/tail*}' }])

export const openedition = definePageUrls(pages, { hosts, checks, lenient: { hostWww: false } })
