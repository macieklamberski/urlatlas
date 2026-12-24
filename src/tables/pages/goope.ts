import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { exact: ['r.goope.jp'], tenant: ['goope.jp'] }

export const checks = { templateId: digitsRegex }

// A free site sits under its name on r.goope.jp, and any other goope.jp host is the platform's
// own. A site on its own domain is read under its origin. A `t_{id}` segment serves the site in
// another template, and a chamber of commerce site keeps its pages under /shokokai.
const pages = urlRows([
  // Every theme prints the site's QR code from r.goope.jp unless the owner hides it.
  { key: 'qr', main: '{scheme}://r.goope.jp/qr{/tail*}' },
  {
    key: 'members',
    main: '{scheme}://r.goope.jp/{site}/shokokai/member{/tail*}',
    aliases: ['{scheme}://r.goope.jp/{site}/t_{templateId}/shokokai/member{/tail*}'],
  },
  {
    key: 'association',
    main: '{scheme}://r.goope.jp/{site}/shokokai{/tail*}',
    aliases: ['{scheme}://r.goope.jp/{site}/t_{templateId}/shokokai{/tail*}'],
  },
  { key: 'site', main: '{scheme}://r.goope.jp/{site}{/tail*}' },
  { key: 'platform', main: '{scheme}://goope.jp{/tail*}' },
  // A favicon uploaded to a site loads from cdn.goope.jp.
  { key: 'asset', main: '{scheme}://cdn.goope.jp{/tail*}' },
  { key: 'platform', main: '{scheme}://{label}.{domain}{/tail*}' },
  {
    key: 'members',
    main: '{scheme}://{host}/shokokai/member{/tail*}',
    aliases: ['{scheme}://{host}/t_{templateId}/shokokai/member{/tail*}'],
  },
  {
    key: 'association',
    main: '{scheme}://{host}/shokokai{/tail*}',
    aliases: ['{scheme}://{host}/t_{templateId}/shokokai{/tail*}'],
  },
  { key: 'site', main: '{scheme}://{host}{/tail*}' },
])

export const goope = definePageUrls(pages, {
  hosts: { tenant: hosts.tenant },
  checks,
  lenient: { textCase: true },
})
