import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'
import { wordDotOrHyphenRegex } from '../utils/urls.js'

const hosts = { exact: ['rubygems.org', 'www.rubygems.org'] }

// The index and bundler hosts serve the same entries as rubygems.org, with links and ids on their
// own host.
const feeds = feedRows([
  { key: 'versions', main: 'https://rubygems.org/gems/{gem}/versions.atom' },
  { key: 'versions', main: 'https://index.rubygems.org/gems/{gem}/versions.atom' },
  { key: 'versions', main: 'https://bundler.rubygems.org/gems/{gem}/versions.atom' },
  { key: 'latest-gems', main: 'https://rubygems.org/gems.atom' },
  { key: 'latest-gems', main: 'https://index.rubygems.org/gems.atom' },
  { key: 'latest-gems', main: 'https://bundler.rubygems.org/gems.atom' },
  // The dashboard feed of a signed-in user answers only with its `api_key`, so it is claimed and
  // never built.
  { key: 'dashboard', main: 'https://rubygems.org/dashboard.atom?api_key={apiKey}' },
])

// A gem name is letters, digits, underscores, dots and hyphens. Every other page, the home page
// included, links the latest gems feed.
const pages = pageRows([
  {
    key: 'gem',
    main: 'https://rubygems.org/gems/{gem}/{*}',
    checks: { gem: wordDotOrHyphenRegex },
  },
  { key: 'home', main: 'https://rubygems.org/{*}' },
])

export const rubygems = {
  hosts,
  feeds: defineFeedUrls('rubygems', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
