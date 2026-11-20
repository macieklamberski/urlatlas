import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['git.sr.ht'] }

const commitHashRegex = /^[0-9a-f]{40}$/i

const checks = { hash: commitHashRegex }

const feeds = [
  { key: 'commits', main: 'https://git.sr.ht/~{owner}/{repo}/log/rss.xml' },
  // A log at a full commit hash is the history up to that commit, which never changes, not the
  // log of a branch. No page links it, so `resolve` never builds it.
  { key: 'commit-history', main: 'https://git.sr.ht/~{owner}/{repo}/log/{hash}/rss.xml' },
  { key: 'commits', main: 'https://git.sr.ht/~{owner}/{repo}/log/{ref}/rss.xml' },
  { key: 'refs', main: 'https://git.sr.ht/~{owner}/{repo}/refs/rss.xml' },
  { key: 'project', main: 'https://sr.ht/~{owner}/{project}/feed.rss' },
] as const

const pages = [] as const

export const sourcehut = {
  hosts,
  feeds: defineFeedUrls('sourcehut', feeds, { checks }),
  pages: defineUrls(pages, { checks }),
} satisfies Platform
