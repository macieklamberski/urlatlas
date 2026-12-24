import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks } from '../pages/githubGist.js'

// GitHub serves `/{username}/forks.atom` as the user's own gists, and the forked gists only at
// `/{username}/forked.atom`. `/{username}/public.atom` serves the same items as `/{username}.atom`.
const feeds = feedRows([
  { key: 'discover', main: '{scheme}://gist.github.com/discover.atom' },
  { key: 'starred', main: '{scheme}://gist.github.com/{username}/starred.atom' },
  { key: 'forks', main: '{scheme}://gist.github.com/{username}/forked.atom' },
  {
    key: 'gists',
    main: '{scheme}://gist.github.com/{username}.atom',
    aliases: [
      '{scheme}://gist.github.com/{username}/forks.atom',
      '{scheme}://gist.github.com/{username}/public.atom',
    ],
  },
])

export const githubGist = defineFeedUrls('github-gist', feeds, {
  checks,
  lenient: { hostWww: false },
})
