import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { wordDotOrHyphenRegex } from '../utils/urls.js'

export const hosts = { exact: ['pypi.org', 'www.pypi.org'] }

// A project name is letters, digits, dots, underscores and hyphens.
const pages = urlRows([
  {
    key: 'project',
    main: 'https://pypi.org/project/{project}{/tail*}',
    checks: { project: wordDotOrHyphenRegex },
  },
  { key: 'home', main: 'https://pypi.org{/tail*}' },
])

export const pypi = definePageUrls(pages, { lenient: { textCase: true } })
