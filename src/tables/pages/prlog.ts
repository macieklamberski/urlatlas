import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['pressroom.prlog.org'] }

const pages = urlRows([
  { key: 'pressroom', main: '{scheme}://pressroom.prlog.org/{pressroomId}{/tail*}' },
])

export const prlog = definePageUrls(pages)
