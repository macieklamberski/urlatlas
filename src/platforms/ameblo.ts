import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['ameblo.jp', 'www.ameblo.jp'] }

// A blog page links its feed on rssblog.ameba.jp, and ameblo.jp serves the same feeds under the
// same paths.
const feeds = defineFeedUrls(
  'ameblo',
  [
    {
      key: 'posts',
      main: 'https://rssblog.ameba.jp/{username}/rss20.xml',
      format: 'rss',
      aliases: ['{scheme}://{host}/{username}/rss20.xml'],
    },
    {
      key: 'posts',
      main: 'https://rssblog.ameba.jp/{username}/atom.xml',
      format: 'atom',
      aliases: ['{scheme}://{host}/{username}/atom.xml'],
    },
    {
      key: 'posts',
      main: 'https://rssblog.ameba.jp/{username}/rss.html',
      format: 'rdf',
      aliases: ['{scheme}://{host}/{username}/rss.html'],
    },
  ],
  {
    hosts: { exact: hosts.exact },
  },
)

export const ameblo = {
  hosts,
  feeds,
} satisfies Platform
