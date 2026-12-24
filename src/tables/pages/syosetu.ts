import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { exact: ['mypage.syosetu.com'] }

export const checks = { writerId: digitsRegex }

const pages = urlRows([{ key: 'writer', main: '{scheme}://mypage.syosetu.com/{writerId}{/tail*}' }])

export const syosetu = definePageUrls(pages, { checks })
