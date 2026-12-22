import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

export const hosts = { exact: ['goodreads.com', 'www.goodreads.com'] }

const checks = { userId: digitsRegex }

// A user page answers at /user/show/{id} and at its canonical /user/show/{id}-{slug}, and a review
// list the same way, with the shelf it shows in the query.
const pages = urlRows([
  {
    key: 'user',
    main: '{scheme}://{host}/user/show/{userId}{/tail*}',
    aliases: ['{scheme}://{host}/user/show/{userId}-{slug}{/tail*}'],
  },
  {
    key: 'reviews',
    main: '{scheme}://{host}/review/list/{userId}{/tail*}{?shelf}',
    aliases: ['{scheme}://{host}/review/list/{userId}-{slug}{/tail*}{?shelf}'],
  },
])

/** @deprecated Goodreads retired its feeds, every list_rss url answers 404. */
export const goodreads = definePageUrls(pages, {
  hosts,
  checks,
  // The private key of an account's own feeds.
  tokenParams: ['key'],
  lenient: { textCase: true },
})
