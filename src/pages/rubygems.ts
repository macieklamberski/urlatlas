import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { wordDotOrHyphenRegex } from '../utils/urls.js'

export const hosts = { exact: ['rubygems.org', 'www.rubygems.org'] }

// A gem name is letters, digits, underscores, dots and hyphens. Every other page, the home page
// included, links the latest gems feed.
const pages = urlRows([
  {
    key: 'gem',
    main: '{scheme}://rubygems.org/gems/{gem}{/tail*}',
    checks: { gem: wordDotOrHyphenRegex },
  },
  { key: 'home', main: '{scheme}://rubygems.org{/tail*}' },
])

export const rubygems = definePageUrls(pages, {
  // The key of the account whose dashboard feed it opens.
  tokenParams: ['api_key'],
  lenient: { textCase: true },
})
