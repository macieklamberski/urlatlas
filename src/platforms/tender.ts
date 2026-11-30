import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['tenderapp.com'] }

// A discussion's id leads its path segment, and `new.atom` under a category is the form for a
// new discussion.
const discussionRegex = /^\d+[^/]*$/

const checks = { discussion: discussionRegex }

// A site's root comes from its settings script, which a feed URL does not carry, so the table
// claims a feed on a Tender host under its origin or `/help` only. A custom domain carries no
// marker in the URL alone, so its feeds are built here but not claimed.
const feeds = feedRows([
  { key: 'discussions', main: '{scheme}://{host}{/base*}/discussions.atom' },
  { key: 'discussions', main: '{scheme}://{host}{/base*}/help/discussions.atom' },
  { key: 'comments', main: '{scheme}://{host}{/base*}/comments/recent.atom' },
  { key: 'comments', main: '{scheme}://{host}{/base*}/help/comments/recent.atom' },
  // The page links its comments feed with the discussion repeated as `discussion_id`, and the
  // feed answers without it too.
  {
    key: 'discussion',
    main: '{scheme}://{host}{/base*}/discussions/{category}/{discussion}.atom?discussion_id={discussionId}',
  },
  {
    key: 'discussion',
    main: '{scheme}://{host}{/base*}/discussions/{category}/{discussion}.atom',
  },
  {
    key: 'discussion',
    main: '{scheme}://{host}{/base*}/help/discussions/{category}/{discussion}.atom',
  },
])

const pages = pageRows([])

export const tender = {
  hosts,
  feeds: defineFeedUrls('tender', feeds, { hosts, checks }),
  pages: definePageUrls(pages, { hosts, checks }),
} satisfies Platform
