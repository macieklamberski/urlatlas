import { hosts } from '../pages/gitea.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// Every feed comes as Atom and RSS, emitted as two entries, so validation keeps the one a host
// serves. The table claims a feed only on Codeberg and gitea.com: a self-hosted instance is known
// by its session cookie, which a feed URL does not carry. A slashed branch, such as v11.0/forgejo,
// reads as the file history, so the one-segment rows come first, and a repo's activity comes
// before its owner's, so a page with a repo builds the repo's.
const feeds = feedRows([
  { key: 'activity', main: '{scheme}://{host}{/base*}/{owner}/{repo}.atom', format: 'atom' },
  { key: 'activity', main: '{scheme}://{host}{/base*}/{owner}/{repo}.rss', format: 'rss' },
  { key: 'activity', main: '{scheme}://{host}{/base*}/{owner}.atom', format: 'atom' },
  { key: 'activity', main: '{scheme}://{host}{/base*}/{owner}.rss', format: 'rss' },
  {
    key: 'releases',
    main: '{scheme}://{host}{/base*}/{owner}/{repo}/releases.atom',
    format: 'atom',
  },
  { key: 'releases', main: '{scheme}://{host}{/base*}/{owner}/{repo}/releases.rss', format: 'rss' },
  { key: 'tags', main: '{scheme}://{host}{/base*}/{owner}/{repo}/tags.atom', format: 'atom' },
  { key: 'tags', main: '{scheme}://{host}{/base*}/{owner}/{repo}/tags.rss', format: 'rss' },
  {
    key: 'branch-commits',
    main: '{scheme}://{host}{/base*}/{owner}/{repo}/atom/branch/{branch}',
    format: 'atom',
  },
  {
    key: 'branch-commits',
    main: '{scheme}://{host}{/base*}/{owner}/{repo}/rss/branch/{branch}',
    format: 'rss',
  },
  {
    key: 'file-history',
    main: '{scheme}://{host}{/base*}/{owner}/{repo}/atom/branch{/path*}',
    format: 'atom',
  },
  {
    key: 'file-history',
    main: '{scheme}://{host}{/base*}/{owner}/{repo}/rss/branch{/path*}',
    format: 'rss',
  },
])

// An activity feed reads the one day it lists. Any feed takes a `token` or `access_token`.
const queryParamsRegex = /^date$/

export const gitea = defineFeedUrls('gitea', feeds, { hosts, queryParams: queryParamsRegex })
