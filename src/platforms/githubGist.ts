import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['gist.github.com'] }

// GitHub serves `/{username}/forks.atom` as the user's own gists, and the forked gists only at
// `/{username}/forked.atom`.
const feeds = defineFeedUrls('github-gist', [
  { key: 'discover', main: 'https://gist.github.com/discover.atom' },
  { key: 'starred', main: 'https://gist.github.com/{username}/starred.atom' },
  { key: 'forks', main: 'https://gist.github.com/{username}/forked.atom' },
  {
    key: 'gists',
    main: 'https://gist.github.com/{username}.atom',
    aliases: ['https://gist.github.com/{username}/forks.atom'],
  },
])

export const githubGist = {
  hosts,
  feeds,
} satisfies Platform
