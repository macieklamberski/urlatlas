import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['git.sr.ht'] }

const commitHashRegex = /^[0-9a-f]{40}$/i

const checks = { hash: commitHashRegex }

const feeds = feedRows([
  { key: 'commits', main: 'https://git.sr.ht/~{owner}/{repo}/log/rss.xml' },
  // A log at a full commit hash is the history up to that commit, which never changes, not the
  // log of a branch. No page links it, so `resolve` never builds it.
  { key: 'commit-history', main: 'https://git.sr.ht/~{owner}/{repo}/log/{hash}/rss.xml' },
  { key: 'commits', main: 'https://git.sr.ht/~{owner}/{repo}/log/{ref}/rss.xml' },
  { key: 'refs', main: 'https://git.sr.ht/~{owner}/{repo}/refs/rss.xml' },
  { key: 'project', main: 'https://sr.ht/~{owner}/{project}/feed.rss' },
])

// A repository sits on the git host and a project on the apex, both under the owner. The owner's
// own page is the same on the apex and on the service hosts.
const pages = pageRows([
  { key: 'repo', main: 'https://git.sr.ht/~{owner}/{repo}/{*}' },
  { key: 'project', main: 'https://sr.ht/~{owner}/{project}/{*}' },
  {
    key: 'user',
    main: 'https://sr.ht/~{owner}',
    aliases: ['https://git.sr.ht/~{owner}', 'https://todo.sr.ht/~{owner}'],
  },
])

export const sourcehut = {
  hosts,
  feeds: defineFeedUrls('sourcehut', feeds, { checks }),
  pages: defineUrls(pages, { checks, isFallThrough: true }),
} satisfies Platform
