# urlatlas

[![codecov](https://codecov.io/gh/macieklamberski/urlatlas/branch/main/graph/badge.svg)](https://codecov.io/gh/macieklamberski/urlatlas)
[![npm version](https://img.shields.io/npm/v/urlatlas.svg)](https://www.npmjs.com/package/urlatlas)
[![license](https://img.shields.io/npm/l/urlatlas.svg)](https://github.com/macieklamberski/urlatlas/blob/main/LICENSE)

A list of URL rules for platforms like YouTube, Substack and WordPress.com. Use it to read a platform's URLs and to build its feed URLs.

Each kind of URL is a table of its own on the platform:

| Kind | What it answers | Since |
|---|---|---|
| `pages` | What a page URL points to, as a channel, a profile or a post, and the ids in it | 1.0 |
| `feeds` | Which feeds a platform serves, how to write their URLs, and which spellings are one feed | 1.0 |
| `favicons` | Where a platform keeps the icon of a site or a profile, and which images are its generic placeholders | 1.1 |
| `embeds` | Which player URL plays a video, a track or a post | planned for 1.2 |

## Usage

```bash
npm install urlatlas
```

Every platform is a named export, and `defaultPlatforms` holds all of them.

When you need only one kind of URL, import it from its own entry point. `urlatlas/feeds` exports each platform's feed table under the platform's name, with `defaultFeeds` and a `getMainFeedUrl` that takes feed tables. `urlatlas/pages` does the same for page tables, with `defaultPages`, and `urlatlas/favicons` for favicon tables, with `defaultFavicons`. A bundle then carries only the tables it imports: every feed table comes to 61 kB gzipped, against 78 kB for every platform.

```ts
import { defaultFeeds, getMainFeedUrl, youtube } from 'urlatlas/feeds'

youtube.getFeedUrl('videos', { values: { channel: 'uAXFkgsw1L7xaCfnd5JJOw' } })
// 'https://www.youtube.com/feeds/videos.xml?playlist_id=UULFuAXFkgsw1L7xaCfnd5JJOw'

getMainFeedUrl('https://alice.wordpress.com/?feed=rss2', defaultFeeds)
// 'https://alice.wordpress.com/feed/'
```

### Read a page URL

A read returns the key of the row that took the URL, the values in it, the row itself, and how it matched: exactly as the row writes it, through an alias, or leniently.

```ts
import { youtube } from 'urlatlas'

youtube.pages.readUrl('https://www.youtube.com/@mkbhd/videos')
// {
//   key: 'handle',
//   values: { scheme: 'https', host: 'www.youtube.com', handle: 'mkbhd' },
//   row: { key: 'handle', main: '{scheme}://{host}/@{handle}{/tail*}{?list,listType}' },
//   isAliasMatch: false,
//   isExactMatch: false,
//   isLenientMatch: false,
// }

youtube.pages.readUrl('https://youtu.be/dQw4w9WgXcQ')
// {
//   key: 'watch',
//   values: { scheme: 'https', videoId: 'dQw4w9WgXcQ' },
//   row: { key: 'watch', main: '{scheme}://youtu.be/{videoId}{/tail*}{?list,listType}' },
//   isAliasMatch: false,
//   isExactMatch: true,
//   isLenientMatch: false,
// }
```

### Write a feed URL

The values a page read returns go straight into a feed build:

```ts
const page = youtube.pages.readUrl('https://www.youtube.com/channel/UCuAXFkgsw1L7xaCfnd5JJOw')

youtube.feeds.getFeedUrl('videos', { values: page.values })
// 'https://www.youtube.com/feeds/videos.xml?playlist_id=UULFuAXFkgsw1L7xaCfnd5JJOw'
```

On a platform where every site has its own host, take the feeds of one site:

```ts
import { substack } from 'urlatlas'

substack.feeds.forSite('https://example.substack.com/p/hello')?.getFeedUrl('newsletter')
// 'https://example.substack.com/feed'
```

When a feed comes in several formats, `format` picks one:

```ts
import { bearblog } from 'urlatlas'

bearblog.feeds.forSite('https://alice.bearblog.dev/')?.getFeedUrl('posts', { format: 'rss' })
// 'https://alice.bearblog.dev/feed/?type=rss'
```

### Recognize a feed URL

A hint names the kind of feed a URL is and, where the URL says it, its format. A read adds the values the URL carries:

```ts
import { wordpress, youtube } from 'urlatlas'

wordpress.feeds.getFeedHint('https://alice.wordpress.com/category/news/feed/atom/')
// { key: 'wordpress:category', format: 'atom' }

wordpress.feeds.readUrl('https://alice.wordpress.com/category/news/feed/atom/')
// {
//   key: 'category',
//   values: { scheme: 'https', host: 'alice.wordpress.com', category: ['news'] },
//   row: {
//     key: 'category',
//     main: '{scheme}://{host}/category{/category*}/feed/atom/',
//     format: 'atom',
//     aliases: ['{scheme}://{host}/category{/category*}/?feed=atom'],
//   },
//   isAliasMatch: false,
//   isExactMatch: true,
//   isLenientMatch: false,
// }

youtube.feeds.getFeedHint('https://www.youtube.com/feeds/videos.xml?playlist_id=UUSHuAXFkgsw1L7xaCfnd5JJOw')
// { key: 'youtube:shorts' }
```

### Find the main spelling of a feed URL

One feed often answers at several URLs. `getMainFeedUrl` returns the one spelling a platform uses, so two URLs of the same feed compare equal:

```ts
import { defaultPlatforms, getMainFeedUrl } from 'urlatlas'

getMainFeedUrl('http://www.alice.blogspot.co.uk/feeds/posts/default', defaultPlatforms)
// 'https://alice.blogspot.com/feeds/posts/default'

getMainFeedUrl('https://alice.wordpress.com/?feed=rss2', defaultPlatforms)
// 'https://alice.wordpress.com/feed/'

getMainFeedUrl('https://old.reddit.com/r/rss/.rss?limit=10', defaultPlatforms)
// 'https://www.reddit.com/r/rss/.rss?limit=10'

getMainFeedUrl('http://Example.substack.com//feed/', defaultPlatforms)
// 'http://example.substack.com/feed'
```

### Find a favicon

A favicon table has rows of three kinds. An `icon` row is an image URL, an `api` row is a JSON URL that holds the image, and a `placeholder` row is a generic image a platform serves to an account with no picture of its own. An `api` row carries [JSON Pointers](https://www.rfc-editor.org/rfc/rfc6901) to the image field, tried in order. Read the page first, then build from its values:

```ts
import { github, reddit } from 'urlatlas/favicons'

github.getFaviconUrl('icon', { values: { owner: 'octocat' } })
// 'https://github.com/octocat.png'

reddit.getFaviconEntry('api', { values: { subreddit: 'rust' } })
// {
//   uri: 'https://www.reddit.com/r/rust/about.json',
//   key: 'api',
//   pointers: ['/data/community_icon', '/data/icon_img'],
// }
```

A self-hosted platform builds on the page's own host through `forSite`. Pass a `variant` where two rows take the same values:

```ts
import { gitlab } from 'urlatlas/favicons'

gitlab.forSite('https://gitlab.gnome.org/GNOME')?.getFaviconEntry('api', {
  values: { namespace: 'GNOME' },
  variant: 'group',
})
// { uri: 'https://gitlab.gnome.org/api/v4/groups/GNOME', key: 'api', pointers: ['/avatar_url'] }
```

`getMainFaviconUrl` writes another size or crop of an image as the one its row names, and `readUrl` tells a placeholder apart:

```ts
import { defaultFavicons, getMainFaviconUrl, goodreads } from 'urlatlas/favicons'

getMainFaviconUrl('https://yt3.ggpht.com/ytc/AIdro_kX4=s88-c-k-c0x00ffffff-no-rj', defaultFavicons)
// 'https://yt3.ggpht.com/ytc/AIdro_kX4=s900-c-k-c0x00ffffff-no-rj'

goodreads.readUrl('https://s.gr-assets.com/assets/nophoto/user/u_200x266.png')?.key
// 'placeholder'
```

A self-hosted platform such as BookWyrm, Pixelfed or PeerTube lists no hosts, so its rows read only with `isAnyHost`. Pass it to tell a placeholder apart on such a platform:

```ts
import { pixelfed } from 'urlatlas/favicons'

pixelfed.readUrl('https://pixelfed.social/storage/avatars/default.jpg', { isAnyHost: true })?.key
// 'placeholder'
```

### Check whether a URL is on a platform

```ts
import { substack } from 'urlatlas'

substack.isOwnHost('https://example.substack.com/p/hello') // true
substack.isOwnHost('https://example.com/') // false
```

## How it's built

Every platform's URLs are [urlmason](https://github.com/macieklamberski/urlmason) tables, written as URI Templates, [RFC 6570](https://www.rfc-editor.org/rfc/rfc6570):

```
{scheme}://{host}/feed/
https://www.youtube.com/feeds/videos.xml?channel_id={channelId}
```

[urlmason's README](https://github.com/macieklamberski/urlmason#readme) covers how a template reads a URL and writes it back.
