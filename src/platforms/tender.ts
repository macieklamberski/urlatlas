import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['tenderapp.com'] }

// A discussion's id leads its path segment, and `new.atom` under a category is the form for a
// new discussion.
const discussionRegex = /^\d+[^/]*$/

// A site's root comes from its settings script, which a feed URL does not carry, so the table
// claims a feed on a Tender host under its origin or `/help` only. A custom domain carries no
// marker in the URL alone, so its feeds are built here but not claimed.
const feeds = defineFeedUrls(
  'tender',
  [
    { key: 'discussions', main: '{root}/discussions.atom' },
    { key: 'discussions', main: '{root}/help/discussions.atom' },
    { key: 'comments', main: '{root}/comments/recent.atom' },
    { key: 'comments', main: '{root}/help/comments/recent.atom' },
    // The page links its comments feed with the discussion repeated as `discussion_id`, and the
    // feed answers without it too.
    {
      key: 'discussion',
      main: '{root}/discussions/{category}/{discussion}.atom?discussion_id={discussionId}',
      aliases: ['{root}/discussions/{category}/{discussion}.atom'],
    },
    { key: 'discussion', main: '{root}/help/discussions/{category}/{discussion}.atom' },
  ],
  {
    hosts: { tenants: hosts.tenants },
    checks: { discussion: discussionRegex },
  },
)

export const tender = {
  hosts,
  feeds,
} satisfies Platform
