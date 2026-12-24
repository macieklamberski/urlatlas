import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { wordOrHyphenRegex } from '../../utils/urls.js'
import { checks, hosts, isPathHost, rootChecks } from '../pages/insanejournal.js'

// A feed under a journal's path is a feed on a path host alone, and `www` in front of one is no
// path host.
const pathChecks = { host: isPathHost }

// A journal named in a path is built into a host label, which holds no space or other character
// a host refuses.
const labelChecks = { journal: wordOrHyphenRegex }

// A feed under a journal's path is built on the host of its page, so the build rows come first:
// a page fills the `{host}` of a subdomain row too. A page on www or the apex fills a `{host}` no
// feed sits on, so every `{host}` row checks it, and the journal falls to its own subdomain.
const feeds = feedRows([
  {
    key: 'posts-tag',
    main: '{scheme}://{host}/{journal}/data/rss?tag={tag}',
    format: 'rss',
    checks: pathChecks,
    isBuildOnly: true,
  },
  {
    key: 'posts-tag',
    main: '{scheme}://{host}/{journal}/data/atom?tag={tag}',
    format: 'atom',
    checks: pathChecks,
    isBuildOnly: true,
  },
  {
    key: 'posts',
    main: '{scheme}://{host}/{journal}/data/rss',
    format: 'rss',
    checks: pathChecks,
    isBuildOnly: true,
  },
  {
    key: 'posts',
    main: '{scheme}://{host}/{journal}/data/atom',
    format: 'atom',
    checks: pathChecks,
    isBuildOnly: true,
  },
  {
    key: 'userpics',
    main: '{scheme}://{host}/{journal}/data/userpics',
    format: 'atom',
    checks: pathChecks,
    isBuildOnly: true,
  },
  {
    key: 'posts-tag',
    main: '{scheme}://{host}/{journal}/data/rss?tag={tag}',
    format: 'rss',
    checks: pathChecks,
  },
  {
    key: 'posts-tag',
    main: '{scheme}://{host}/{journal}/data/atom?tag={tag}',
    format: 'atom',
    checks: pathChecks,
  },
  {
    key: 'posts',
    main: '{scheme}://{host}/{journal}/data/rss',
    format: 'rss',
    checks: pathChecks,
  },
  {
    key: 'posts',
    main: '{scheme}://{host}/{journal}/data/atom',
    format: 'atom',
    checks: pathChecks,
  },
  {
    key: 'userpics',
    main: '{scheme}://{host}/{journal}/data/userpics',
    format: 'atom',
    checks: pathChecks,
  },
  {
    key: 'posts-tag',
    main: '{scheme}://{host}/data/rss?tag={tag}',
    format: 'rss',
    checks: rootChecks,
  },
  {
    key: 'posts-tag',
    main: '{scheme}://{host}/data/atom?tag={tag}',
    format: 'atom',
    checks: rootChecks,
  },
  { key: 'posts', main: '{scheme}://{host}/data/rss', format: 'rss', checks: rootChecks },
  { key: 'posts', main: '{scheme}://{host}/data/atom', format: 'atom', checks: rootChecks },
  { key: 'userpics', main: '{scheme}://{host}/data/userpics', format: 'atom', checks: rootChecks },
  // An asylum named on www serves its feeds on the asylums host.
  {
    key: 'posts-tag',
    main: '{scheme}://asylums.insanejournal.com/{asylum}/data/rss?tag={tag}',
    format: 'rss',
    isBuildOnly: true,
  },
  {
    key: 'posts-tag',
    main: '{scheme}://asylums.insanejournal.com/{asylum}/data/atom?tag={tag}',
    format: 'atom',
    isBuildOnly: true,
  },
  {
    key: 'posts',
    main: '{scheme}://asylums.insanejournal.com/{asylum}/data/rss',
    format: 'rss',
    isBuildOnly: true,
  },
  {
    key: 'posts',
    main: '{scheme}://asylums.insanejournal.com/{asylum}/data/atom',
    format: 'atom',
    isBuildOnly: true,
  },
  {
    key: 'userpics',
    main: '{scheme}://asylums.insanejournal.com/{asylum}/data/userpics',
    format: 'atom',
    isBuildOnly: true,
  },
  // A journal named on www serves its feeds on its own subdomain.
  {
    key: 'posts-tag',
    main: '{scheme}://{journal}.insanejournal.com/data/rss?tag={tag}',
    format: 'rss',
    checks: labelChecks,
    isBuildOnly: true,
  },
  {
    key: 'posts-tag',
    main: '{scheme}://{journal}.insanejournal.com/data/atom?tag={tag}',
    format: 'atom',
    checks: labelChecks,
    isBuildOnly: true,
  },
  {
    key: 'posts',
    main: '{scheme}://{journal}.insanejournal.com/data/rss',
    format: 'rss',
    checks: labelChecks,
    isBuildOnly: true,
  },
  {
    key: 'posts',
    main: '{scheme}://{journal}.insanejournal.com/data/atom',
    format: 'atom',
    checks: labelChecks,
    isBuildOnly: true,
  },
  {
    key: 'userpics',
    main: '{scheme}://{journal}.insanejournal.com/data/userpics',
    format: 'atom',
    checks: labelChecks,
    isBuildOnly: true,
  },
])

export const insanejournal = defineFeedUrls('insanejournal', feeds, {
  hosts: { tenant: hosts.tenant },
  checks,
  lenient: { trailingSlash: true },
})
