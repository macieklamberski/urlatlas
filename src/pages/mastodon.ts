import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

// Mastodon serves a page's feed at the page path plus `.rss`, the legacy `.atom` or the ActivityPub
// `.json`, so each spelling reads as the page. A remote handle, `@user@host.tld`, holds dots, so
// only these suffixes are cut. `/users/{username}` serves the profile too.
const pages = urlRows([
  {
    key: 'tag',
    main: '{scheme}://{host}/tags/{tag}.rss{/tail*}',
    aliases: [
      '{scheme}://{host}/tags/{tag}.atom{/tail*}',
      '{scheme}://{host}/tags/{tag}.json{/tail*}',
    ],
  },
  { key: 'tag', main: '{scheme}://{host}/tags/{tag}{/tail*}' },
  {
    key: 'profile',
    main: '{scheme}://{host}/users/{username}.rss{/tail*}',
    aliases: [
      '{scheme}://{host}/users/{username}.atom{/tail*}',
      '{scheme}://{host}/users/{username}.json{/tail*}',
    ],
  },
  { key: 'profile', main: '{scheme}://{host}/users/{username}{/tail*}' },
  {
    key: 'replies',
    main: '{scheme}://{host}/@{username}/with_replies{/tail*}',
    aliases: [
      '{scheme}://{host}/@{username}/with_replies.rss{/tail*}',
      '{scheme}://{host}/@{username}/with_replies.atom{/tail*}',
      '{scheme}://{host}/@{username}/with_replies.json{/tail*}',
    ],
  },
  {
    key: 'media',
    main: '{scheme}://{host}/@{username}/media{/tail*}',
    aliases: [
      '{scheme}://{host}/@{username}/media.rss{/tail*}',
      '{scheme}://{host}/@{username}/media.atom{/tail*}',
      '{scheme}://{host}/@{username}/media.json{/tail*}',
    ],
  },
  {
    key: 'tagged',
    main: '{scheme}://{host}/@{username}/tagged/{tag}.rss{/tail*}',
    aliases: [
      '{scheme}://{host}/@{username}/tagged/{tag}.atom{/tail*}',
      '{scheme}://{host}/@{username}/tagged/{tag}.json{/tail*}',
    ],
  },
  { key: 'tagged', main: '{scheme}://{host}/@{username}/tagged/{tag}{/tail*}' },
  {
    key: 'profile',
    main: '{scheme}://{host}/@{username}.rss{/tail*}',
    aliases: [
      '{scheme}://{host}/@{username}.atom{/tail*}',
      '{scheme}://{host}/@{username}.json{/tail*}',
    ],
  },
  { key: 'profile', main: '{scheme}://{host}/@{username}{/tail*}' },
])

export const mastodon = definePageUrls(pages, { lenient: { textCase: true } })
