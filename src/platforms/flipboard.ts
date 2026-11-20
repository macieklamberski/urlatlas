import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['flipboard.com', 'www.flipboard.com'] }

// The tabs of a profile. Flipboard serves the profile's own feed under each, so none names a
// magazine.
const profileSubpaths = ['followers', 'following', 'magazines']

const isMagazine = (value: string): boolean => {
  return !isAnyOf(value, profileSubpaths)
}

const feeds = defineFeedUrls(
  'flipboard',
  [
    {
      key: 'profile',
      main: 'https://flipboard.com/@{username}.rss',
      aliases: profileSubpaths.map((subpath) => `https://flipboard.com/@{username}/${subpath}.rss`),
    },
    { key: 'magazine', main: 'https://flipboard.com/@{username}/{magazine}.rss' },
    { key: 'topic', main: 'https://flipboard.com/topic/{topic}.rss' },
  ],
  { checks: { magazine: isMagazine } },
)

export const flipboard = {
  hosts,
  feeds,
} satisfies Platform
