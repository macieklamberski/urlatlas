import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { wordOrHyphenRegex } from '../utils/urls.js'

export const hosts = { exact: ['crates.io', 'www.crates.io'] }

// A crate name is letters, digits, underscores and hyphens.
const pages = urlRows([
  {
    key: 'crate',
    main: 'https://crates.io/crates/{crate}{/tail*}',
    checks: { crate: wordOrHyphenRegex },
  },
  { key: 'home', main: 'https://crates.io' },
])

export const cratesIo = definePageUrls(pages, { lenient: { textCase: true } })
