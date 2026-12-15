# urlatlas

[![codecov](https://codecov.io/gh/macieklamberski/urlatlas/branch/main/graph/badge.svg)](https://codecov.io/gh/macieklamberski/urlatlas)
[![npm version](https://img.shields.io/npm/v/urlatlas.svg)](https://www.npmjs.com/package/urlatlas)
[![license](https://img.shields.io/npm/l/urlatlas.svg)](https://github.com/macieklamberski/urlatlas/blob/main/LICENSE)

A list of URL rules for platforms like YouTube, Substack and WordPress.com. Use it to read a platform's URLs and to build its feed URLs.

Each kind of URL is a table of its own on the platform:

| Kind | What it answers |
|---|---|
| `pages` | What a page URL points to, as a channel, a profile or a post, and the ids in it |
| `feeds` | Which feeds a platform serves, how to write their URLs, and which spellings are one feed |
| `favicons` | Deprecated, replaced by `icons`: where a platform keeps the icon of a site or a profile |
| `icons` | Which image pictures a user, a channel or another entity a feed or page belongs to |
| `embeds` | Which player URL plays a video, a track or a post |
| `thumbnails` | Which image stands for a video, a chart or another item, from the values its embed reads |
| `images` | Which file is the image an embed or a page shows, as a GIF or a chart |
| `videos` | Which video file an embed or a page plays |
| `audios` | Which audio file an embed or a page plays, as a podcast episode's mp3 |
| `files` | Which URL downloads a shared file of any type, as a Dropbox, GitHub or Google Drive file |

## Usage

```bash
npm install urlatlas
```

Every platform is a named export, and `defaultPlatforms` holds all of them.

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

The values a page read returns go straight into a feed build. On a platform where every site has its own host, `forSite` takes the feeds of one site, and `format` picks one where a feed comes in several:

```ts
import { bearblog, substack, youtube } from 'urlatlas'

const channel = 'https://www.youtube.com/channel/UCuAXFkgsw1L7xaCfnd5JJOw'
const page = youtube.pages.readUrl(channel)

youtube.feeds.getFeedUrl('videos', { values: page.values })
// 'https://www.youtube.com/feeds/videos.xml?playlist_id=UULFuAXFkgsw1L7xaCfnd5JJOw'

const post = 'https://example.substack.com/p/hello'

substack.feeds.forSite(post)?.getFeedUrl('newsletter')
// 'https://example.substack.com/feed'

const blog = 'https://alice.bearblog.dev/'

bearblog.feeds.forSite(blog)?.getFeedUrl('posts', { format: 'rss' })
// 'https://alice.bearblog.dev/feed/?type=rss'
```

### Recognize a feed URL

A hint names the kind of feed a URL is and, where the URL says it, its format. A read adds the values the URL carries:

```ts
import { wordpress, youtube } from 'urlatlas'

const feed = 'https://alice.wordpress.com/category/news/feed/atom/'

wordpress.feeds.getFeedHint(feed)
// { key: 'wordpress:category', format: 'atom' }

wordpress.feeds.readUrl(feed)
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

const shorts = 'https://www.youtube.com/feeds/videos.xml?playlist_id=UUSHuAXFkgsw1L7xaCfnd5JJOw'

youtube.feeds.getFeedHint(shorts)
// { key: 'youtube:shorts' }
```

### Find the main spelling of a feed URL

One feed often answers at several URLs. `getMainFeedUrl` returns the one spelling a platform uses, so two URLs of the same feed compare equal:

```ts
import { defaultPlatforms, getMainFeedUrl } from 'urlatlas'

const blogspot = 'http://alice.blogspot.co.uk/feeds/posts/default'

getMainFeedUrl(blogspot, defaultPlatforms)
// 'https://alice.blogspot.com/feeds/posts/default'

const reddit = 'https://old.reddit.com/r/rss/.rss?limit=10'

getMainFeedUrl(reddit, defaultPlatforms)
// 'https://www.reddit.com/r/rss/.rss?limit=10'

const substack = 'http://Example.substack.com//feed/'

getMainFeedUrl(substack, defaultPlatforms)
// 'http://example.substack.com/feed'
```

### Find a favicon

The favicon tables are deprecated, and the next major removes them. Each one has an icons table of the same name, shown under [Find an icon](#find-an-icon).

A favicon row has one of four roles. `icon` is an image URL. `api` is a JSON URL, with [JSON Pointers](https://www.rfc-editor.org/rfc/rfc6901) to the field holding the image. `placeholder` is the generic image a platform shows for an account with no picture. `artwork` is the cover of one item, as a track's, which is no icon of its account.

The favicon tables come from `urlatlas/favicons`, one named export per platform:

```ts
import { github, gitlab, reddit } from 'urlatlas/favicons'

github.getFaviconUrl('icon', { values: { owner: 'octocat' } })
// 'https://github.com/octocat.png'

reddit.getFaviconEntry('api', { values: { subreddit: 'rust' } })
// {
//   uri: 'https://www.reddit.com/r/rust/about.json',
//   key: 'api',
//   pointers: ['/data/community_icon', '/data/icon_img'],
// }

const site = gitlab.forSite('https://gitlab.gnome.org/GNOME')

site?.getFaviconEntry('api', { values: { namespace: 'GNOME' }, variant: 'group' })
// {
//   uri: 'https://gitlab.gnome.org/api/v4/groups/GNOME',
//   key: 'api',
//   pointers: ['/avatar_url'],
// }
```

`getMainFaviconUrl` takes a list of favicon tables and writes any size of an image as the size its row names. A self-hosted platform lists no hosts, so its rows read only with `isAnyHost`:

```ts
import { getMainFaviconUrl } from 'urlatlas'
import * as favicons from 'urlatlas/favicons'

const avatar = 'https://yt3.ggpht.com/ytc/AIdro_kX4=s88-c-k-c0x00ffffff-no-rj'

getMainFaviconUrl(avatar, Object.values(favicons))
// 'https://yt3.ggpht.com/ytc/AIdro_kX4=s900-c-k-c0x00ffffff-no-rj'

const image = 'https://pixelfed.social/storage/avatars/default.jpg'

favicons.pixelfed.readUrl(image, { isAnyHost: true })
// {
//   key: 'placeholder',
//   values: { scheme: 'https', host: 'pixelfed.social', base: ['storage'], extension: 'jpg' },
//   row: { key: 'placeholder', main: '{scheme}://{host}{/base*}/avatars/default.{extension}' },
//   isAliasMatch: false,
//   isExactMatch: false,
//   isLenientMatch: false,
// }
```

### Find an icon

An icons table keys each row by the entity it pictures, with the key and values the platform's pages table reads, so a page read builds its icon. A row with `pointers` is a JSON URL, with [JSON Pointers](https://www.rfc-editor.org/rfc/rfc6901) to the field holding the image. A row marked `isPlaceholder` reads the generic image of an entity with none set, so a reader refuses it, and a build skips it. A row keyed `image` reads an image whose URL does not say which entity it pictures, as a Reddit image of a subreddit or a user:

```ts
import { github, lemmy } from 'urlatlas/icons'

github.buildUrl('user', { owner: 'octocat' })
// 'https://github.com/octocat.png'

const site = lemmy.forSite('https://lemmy.ml/c/asklemmy')

site?.buildUrl('community', { community: 'asklemmy' })
// 'https://lemmy.ml/api/v3/community?name=asklemmy'

lemmy.rows.find((row) => row.key === 'community')?.pointers
// ['/community_view/community/icon']
```

### Find a thumbnail

A thumbnail is an image that stands for an item, as a video's poster or a chart's still. The thumbnail tables come from `urlatlas/thumbnails`, one named export per provider, and a row takes the key and the values of the provider's embeds table:

```ts
import { cloudflarestream } from 'urlatlas/embeds'
import { cloudflarestream as cloudflarestreamThumbnails } from 'urlatlas/thumbnails'

const embed = cloudflarestream.readUrl('https://iframe.videodelivery.net/5653cfd537db1edbed98c5c0119f390c')

cloudflarestreamThumbnails.buildUrl('video', embed?.values ?? {})
// 'https://videodelivery.net/5653cfd537db1edbed98c5c0119f390c/thumbnails/thumbnail.jpg'
```

A build writes any `{host}` it is given, so a caller that takes the host from markup checks it with `readUrl` first.

### Find an image

An image is a file that is the item itself, as a GIF or a chart's PNG. The image tables come from `urlatlas/images`, and a row takes the key and the values of the provider's embeds table:

```ts
import { giphy } from 'urlatlas/embeds'
import { giphy as giphyImages } from 'urlatlas/images'

const embed = giphy.readUrl('https://giphy.com/embed/3o7TKMt1VVNkHV2PaE')

giphyImages.buildUrl('gif', embed?.values ?? {})
// 'https://media.giphy.com/media/3o7TKMt1VVNkHV2PaE/giphy.gif'
```

### Find a video file

The video tables come from `urlatlas/videos`, and a row takes the key and the values of the provider's embeds table, so a reader can play the file in a `<video>`:

```ts
import { imgur } from 'urlatlas/embeds'
import { imgur as imgurVideos } from 'urlatlas/videos'

const embed = imgur.readUrl('https://imgur.com/iUq9luK/embed')

imgurVideos.buildUrl('image', embed?.values ?? {})
// 'https://i.imgur.com/iUq9luK.mp4'
```

### Find an audio file

The audio tables come from `urlatlas/audios`, and a row takes the key and the values of the provider's embeds table, so a reader can play the file in an `<audio>`:

```ts
import { spreaker } from 'urlatlas/embeds'
import { spreaker as spreakerAudios } from 'urlatlas/audios'

const embed = spreaker.readUrl('https://widget.spreaker.com/player?episode_id=73938460')

spreakerAudios.buildUrl('episode', embed?.values ?? {})
// 'https://api.spreaker.com/v2/episodes/73938460/play.mp3'
```

### Find a shared file

The file tables come from `urlatlas/files`, for hosts that serve a file of any type, and each writes the URL that downloads it:

```ts
import { github } from 'urlatlas/files'

github.getMainUrl('https://github.com/alien70/InterntOfThings/blob/master/images/0915_SiLabs_Table2.gif')
// 'https://raw.githubusercontent.com/alien70/InterntOfThings/master/images/0915_SiLabs_Table2.gif'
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
