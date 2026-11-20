import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['flipboard.com', 'www.flipboard.com'] }

// Flipboard redirects these profile tabs to the profile itself, so none names a magazine.
const profileSubpaths = ['followers', 'following', 'magazines']

const isMagazine = (value: string): boolean => {
  return !isAnyOf(value, profileSubpaths)
}

const feeds = defineFeedUrls(
  'flipboard',
  [
    { key: 'profile', main: 'https://flipboard.com/@{username}.rss' },
    { key: 'magazine', main: 'https://flipboard.com/@{username}/{magazine}.rss' },
    { key: 'topic', main: 'https://flipboard.com/topic/{topic}.rss' },
  ],
  { checks: { magazine: isMagazine } },
)

export const flipboard = {
  hosts,
  feeds,
} satisfies Platform
