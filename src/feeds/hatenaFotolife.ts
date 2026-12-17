import { decodeSegment, parseUrl } from 'trousse'
import { checks, hosts } from '../pages/hatenaFotolife.js'
import { defineFeedUrls, withFeedBuildHooks } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  // Site-wide listings: the newest photos, and photos by camera model, focal length or color. They
  // sit above the user rows, so a listing route reads as itself and not as a Hatena ID.
  { key: 'recent', main: '{scheme}://f.hatena.ne.jp/userlist?mode=rss' },
  { key: 'site-model', main: '{scheme}://f.hatena.ne.jp/model/{model}?mode=rss' },
  {
    key: 'focal-length',
    main: '{scheme}://f.hatena.ne.jp/focallength/{focalLength}?mode=rss',
  },
  { key: 'color', main: '{scheme}://f.hatena.ne.jp/fotocolor/{color}?mode=rss' },
  { key: 'model', main: '{scheme}://f.hatena.ne.jp/{username}/rss?model={model}' },
  { key: 'photos', main: '{scheme}://f.hatena.ne.jp/{username}/rss' },
  { key: 'folder', main: '{scheme}://f.hatena.ne.jp/{username}/{folder}/rss' },
  { key: 'tag', main: '{scheme}://f.hatena.ne.jp/{username}/t/{tag}?mode=rss' },
  { key: 'stars', main: '{scheme}://f.hatena.ne.jp/{username}/favorite?mode=rss' },
  {
    key: 'star-friends',
    main: '{scheme}://f.hatena.ne.jp/{username}/starfriends?mode=rss',
  },
])

const table = defineFeedUrls('hatena-fotolife', feeds, { hosts, checks })

// The marks `encodeURIComponent` leaves as they are.
const unreservedMarkRegex = /[-.!~*'()]/g

// A user's photos, model, folder and tag feeds name themselves with every byte outside letters,
// digits and `_` escaped, `-` and `.` included: the feed of `kumapu-` is `/kumapu%2D/rss`, and
// `/kumapu-/rss` serves the same bytes. A user's stars feeds are linked unescaped. The fixed words
// of a path are letters only, so the whole path is escaped. An escape that decodes to no character
// stays as written.
const escapedKeys = ['photos', 'model', 'folder', 'tag']

const escapeSegment = (value: string): string => {
  return encodeURIComponent(value).replace(unreservedMarkRegex, (mark) => {
    return `%${mark.charCodeAt(0).toString(16).toUpperCase()}`
  })
}

const escapeFeedUrl = (url: string, key: string): string => {
  const parsedUrl = parseUrl(url)

  if (!parsedUrl || !escapedKeys.includes(key)) {
    return url
  }

  const { origin, pathname, search } = parsedUrl
  const path = pathname
    .split('/')
    .map((segment) => {
      const value = decodeSegment(segment)

      return value === undefined ? segment : escapeSegment(value)
    })
    .join('/')

  return `${origin}${path}${search}`
}

export const hatenaFotolife = withFeedBuildHooks(table, { url: escapeFeedUrl })
