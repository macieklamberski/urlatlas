import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['blog.csdn.net'] }

const pages = urlRows([{ key: 'blog', main: '{scheme}://blog.csdn.net/{username}{/tail*}' }])

export const csdn = definePageUrls(pages)
