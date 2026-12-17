import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['blog.sme.sk'] }

const pages = urlRows([
  { key: 'home', main: '{scheme}://blog.sme.sk' },
  { key: 'blog', main: '{scheme}://blog.sme.sk/{username}{/tail*}' },
])

export const smeBlog = definePageUrls(pages)
