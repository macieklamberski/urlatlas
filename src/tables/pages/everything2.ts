import type { UrlReadOptions } from 'urlmason'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { readPlusAsSpace } from '../../utils/values.js'

// The mobile host and the `.org` one redirect to the main host and keep the path.
export const hosts = { exact: ['everything2.com', 'm.everything2.com', 'everything2.org'] }

const pages = urlRows([
  {
    key: 'user',
    main: '{scheme}://everything2.com/user/{user}',
    aliases: [
      '{scheme}://{host}/user/{user}{/tail*}',
      '{scheme}://{host}/node/ticker/New+Writeups+Atom+Feed?foruser={user}',
      '{scheme}://{host}/?node=New+Writeups+Atom+Feed&type=ticker&foruser={user}',
      '{scheme}://{host}/index.pl?node=New+Writeups+Atom+Feed&type=ticker&foruser={user}',
      '{scheme}://{host}/title/New+Writeups+Atom+Feed?foruser={user}',
      '{scheme}://{host}/node/ticker/Cool+Archive+Atom+Feed?foruser={user}',
      '{scheme}://{host}/?node=Cool+Archive+Atom+Feed&type=ticker&foruser={user}',
      '{scheme}://{host}/index.pl?node=Cool+Archive+Atom+Feed&type=ticker&foruser={user}',
      '{scheme}://{host}/title/Cool+Archive+Atom+Feed?foruser={user}',
    ],
  },
  {
    key: 'home',
    main: '{scheme}://everything2.com/',
    aliases: [
      '{scheme}://{host}/',
      '{scheme}://{host}/node/ticker/New+Writeups+Atom+Feed',
      '{scheme}://{host}/?node=New+Writeups+Atom+Feed&type=ticker',
      '{scheme}://{host}/title/New+Writeups+Atom+Feed',
      '{scheme}://{host}/node/ticker/Cool+Archive+Atom+Feed',
      '{scheme}://{host}/?node=Cool+Archive+Atom+Feed&type=ticker',
      '{scheme}://{host}/title/Cool+Archive+Atom+Feed',
    ],
  },
])

const pageTable = definePageUrls(pages, {
  hosts,
  lenient: { textCase: true, trailingSlash: true },
})

// A user path writes a space in the name as `+`, as a query does.
const readPageUrl = (url: string, options?: UrlReadOptions) => {
  return readPlusAsSpace(pageTable.readUrl(url, options), ['user'])
}

export const everything2 = { ...pageTable, readUrl: readPageUrl } as const
