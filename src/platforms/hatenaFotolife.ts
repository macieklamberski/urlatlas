import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['f.hatena.ne.jp'] }

const feeds = defineFeedUrls(
  'hatena-fotolife',
  [
    { key: 'photos', main: 'https://f.hatena.ne.jp/{username}/rss' },
    { key: 'model', main: 'https://f.hatena.ne.jp/{username}/rss?model={model}' },
    { key: 'folder', main: 'https://f.hatena.ne.jp/{username}/{folder}/rss' },
    { key: 'tag', main: 'https://f.hatena.ne.jp/{username}/t/{tag}?mode=rss' },
    { key: 'stars', main: 'https://f.hatena.ne.jp/{username}/favorite?mode=rss' },
    {
      key: 'star-friends',
      main: 'https://f.hatena.ne.jp/{username}/starfriends?mode=rss',
    },
    // Site-wide listings: the newest photos, and photos by camera model, focal length or color.
    { key: 'recent', main: 'https://f.hatena.ne.jp/userlist?mode=rss' },
    { key: 'site-model', main: 'https://f.hatena.ne.jp/model/{model}?mode=rss' },
    {
      key: 'focal-length',
      main: 'https://f.hatena.ne.jp/focallength/{focalLength}?mode=rss',
    },
    { key: 'color', main: 'https://f.hatena.ne.jp/fotocolor/{color}?mode=rss' },
  ],
  { hosts: { exact: hosts.exact } },
)

export const hatenaFotolife = {
  hosts,
  feeds,
} satisfies Platform
