import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// The sorts Lemmy serves, in the one letter case it accepts: `sort=TopWeek` answers the feed and
// `sort=topweek` a 400.
export const sorts = [
  'Active',
  'Hot',
  'New',
  'Old',
  'TopHour',
  'TopSixHour',
  'TopTwelveHour',
  'TopDay',
  'TopWeek',
  'TopMonth',
  'TopThreeMonths',
  'TopSixMonths',
  'TopNineMonths',
  'TopYear',
  'TopAll',
  'Controversial',
  'Scaled',
  'MostComments',
  'NewComments',
] as const

// A community and a user page carry their sort and limit in the query, as the home page does.
// A feed URL names the community or the user its feed is built from.
const pages = urlRows([
  {
    key: 'community',
    main: '{scheme}://{host}{/base*}/c/{community}{/tail*}{?sort,limit}',
    aliases: ['{scheme}://{host}{/base*}/feeds/c/{community}.xml{?sort,limit}'],
  },
  {
    key: 'user',
    main: '{scheme}://{host}{/base*}/u/{username}{/tail*}{?sort,limit}',
    aliases: ['{scheme}://{host}{/base*}/feeds/u/{username}.xml{?sort,limit}'],
  },
  { key: 'home', main: '{scheme}://{host}{/base*}{/tail*}{?sort,limit}' },
])

export const lemmy = definePageUrls(pages, { lenient: { textCase: true } })
