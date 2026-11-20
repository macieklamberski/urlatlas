import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['behance.net', 'www.behance.net'] }

// Routes of the site, which name no user: /search/projects is a search, not a profile tab.
const sitePaths = ['search']

const isUsername = (value: string): boolean => {
  return !isAnyOf(value, sitePaths)
}

const feeds = defineFeedUrls(
  'behance',
  [
    { key: 'portfolio', main: 'https://www.behance.net/feeds/user?username={username}' },
    { key: 'projects', main: 'https://www.behance.net/feeds/projects' },
  ],
  { checks: { username: isUsername } },
)

export const behance = {
  hosts,
  feeds,
} satisfies Platform
