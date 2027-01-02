import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/everything2.js'

// With `foruser` the Cool Archive feed serves the writeups of the user too. A name no user has
// answers with the feed of the whole site.
const feeds = feedRows([
  {
    key: 'user-writeups',
    main: '{scheme}://everything2.com/node/ticker/New+Writeups+Atom+Feed?foruser={user}',
    aliases: [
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
    key: 'writeups',
    main: '{scheme}://everything2.com/node/ticker/New+Writeups+Atom+Feed',
    aliases: [
      '{scheme}://{host}/node/ticker/New+Writeups+Atom+Feed',
      '{scheme}://{host}/?node=New+Writeups+Atom+Feed&type=ticker',
      '{scheme}://{host}/title/New+Writeups+Atom+Feed',
    ],
  },
  {
    key: 'cool-archive',
    main: '{scheme}://everything2.com/node/ticker/Cool+Archive+Atom+Feed',
    aliases: [
      '{scheme}://{host}/node/ticker/Cool+Archive+Atom+Feed',
      '{scheme}://{host}/?node=Cool+Archive+Atom+Feed&type=ticker',
      '{scheme}://{host}/title/Cool+Archive+Atom+Feed',
    ],
  },
])

export const everything2 = defineFeedUrls('everything2', feeds, {
  hosts,
  lenient: { textCase: true, trailingSlash: true, valueCase: ['user'] },
  isQueryKept: false,
})
