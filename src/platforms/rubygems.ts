import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['rubygems.org', 'www.rubygems.org'] }

// The index and bundler hosts serve the same entries as rubygems.org, with links and ids on their
// own host.
const feeds = [
  { key: 'versions', main: 'https://rubygems.org/gems/{gem}/versions.atom' },
  { key: 'versions', main: 'https://index.rubygems.org/gems/{gem}/versions.atom' },
  { key: 'versions', main: 'https://bundler.rubygems.org/gems/{gem}/versions.atom' },
  { key: 'latest-gems', main: 'https://rubygems.org/gems.atom' },
  { key: 'latest-gems', main: 'https://index.rubygems.org/gems.atom' },
  { key: 'latest-gems', main: 'https://bundler.rubygems.org/gems.atom' },
  // The dashboard feed of a signed-in user answers only with its `api_key`, so it is claimed and
  // never built.
  { key: 'dashboard', main: 'https://rubygems.org/dashboard.atom?api_key={apiKey}' },
] as const

const pages = [] as const

export const rubygems = {
  hosts,
  feeds: defineFeedUrls('rubygems', feeds),
  pages: defineUrls(pages),
} satisfies Platform
