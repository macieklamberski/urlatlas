import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['tenderapp.com'] }

// The apex, its www host and a host nested under it are the platform's own.
const portalHostRegex = /^(?:www\.|(?:[a-z0-9-]+\.){2,})?tenderapp\.com$/

const pageHosts = { exact: [portalHostRegex], tenant: hosts.tenant }

// A discussion's id leads its path segment, and `new.atom` under a category is the form for a
// new discussion.
const discussionRegex = /^\d+(?:[^\d/][^/]*)?$/

export const checks = { discussion: discussionRegex }

// A site's root comes from its settings script, and a site with none in reach sits under /help
// when the page does.
const pages = urlRows([
  { key: 'platform', main: '{scheme}://{host}{/tail*}', checks: { host: portalHostRegex } },
  {
    key: 'discussion',
    main: '{scheme}://{host}{/base*}/discussions/{category}/{discussion}',
    aliases: [
      '{scheme}://{host}{/base*}/discussions/{category}/{discussion}.atom',
      '{scheme}://{host}{/base*}/discussions/{category}/{discussion}.atom?discussion_id={discussion}',
    ],
  },
  {
    key: 'discussion',
    main: '{scheme}://{host}{/base*}/help/discussions/{category}/{discussion}',
    aliases: [
      '{scheme}://{host}{/base*}/help/discussions/{category}/{discussion}.atom',
      '{scheme}://{host}{/base*}/help/discussions/{category}/{discussion}.atom?discussion_id={discussion}',
    ],
  },
  { key: 'help', main: '{scheme}://{host}/help{/tail*}' },
  { key: 'site', main: '{scheme}://{site}.{domain}{/tail*}' },
])

export const tender = definePageUrls(pages, {
  hosts: pageHosts,
  checks,
  lenient: { textCase: true, trailingSlash: true },
})
