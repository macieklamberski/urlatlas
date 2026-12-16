import { checks } from '../pages/githubGist.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// GitHub serves `/{username}/forks.atom` as the user's own gists, and the forked gists only at
// `/{username}/forked.atom`.
const feeds = feedRows([
  { key: 'discover', main: 'https://gist.github.com/discover.atom' },
  { key: 'starred', main: 'https://gist.github.com/{username}/starred.atom' },
  { key: 'forks', main: 'https://gist.github.com/{username}/forked.atom' },
  {
    key: 'gists',
    main: 'https://gist.github.com/{username}.atom',
    aliases: ['https://gist.github.com/{username}/forks.atom'],
  },
])

export const githubGist = defineFeedUrls('github-gist', feeds, {
  checks,
  lenient: { hostWww: false },
})
