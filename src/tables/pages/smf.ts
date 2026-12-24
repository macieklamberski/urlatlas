import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex, profileActionRegex, viewActionRegex } from '../../utils/urls.js'

// A board page names its board and the first topic it lists, as `?board=11.0`. The forum's script
// url is its folder, and a guest without cookies gets it with a `PHPSESSID` query appended. SMF
// joins query pairs by `;` as well as `&`, as `?action=forum;board=11.0`.
const pages = urlRows([
  {
    key: 'board',
    main: '{scheme}://{host}{/base*}?board={board}.{start}',
    aliases: ['{scheme}://{host}{/base*}?board={board}'],
    checks: { board: digitsRegex },
  },
  {
    key: 'script',
    main: '{scheme}://{host}{/base*}?topic={topicId}.{start}',
    checks: { topicId: digitsRegex },
  },
  {
    key: 'script',
    main: '{scheme}://{host}{/base*}?topic={topicId}',
    checks: { topicId: digitsRegex },
  },
  {
    key: 'script',
    main: '{scheme}://{host}{/base*}?action={action}&u={userId}',
    checks: { action: profileActionRegex, userId: digitsRegex },
  },
  // A picture of the gallery.
  {
    key: 'script',
    main: '{scheme}://{host}{/base*}?action={action}&sa={view}&id={pictureId}',
    checks: { action: /^gallery$/i, view: viewActionRegex, pictureId: digitsRegex },
  },
  { key: 'script', main: '{scheme}://{host}{/base*}' },
])

export const smf = definePageUrls(pages, { lenient: { semicolonSeparator: true, textCase: true } })
