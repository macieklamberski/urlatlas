import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// The date is the show's day as the path spells it, `{year}/{month}/{day}`, with or without a
// leading zero. Its digits tell a story page from the site's other four-segment routes.
const checks = { year: digitsRegex, month: digitsRegex, day: digitsRegex }

// The player plays a day's whole show, its headlines, or one story when a slug follows the date.
// Each kind's page names the same item. The retired v2 loader script,
// `/embed_show_v2/{width}/{date}/story/{slug}`, answers 404 and named a story by the same date
// and slug.
const embeds = pageRows([
  {
    key: 'story',
    main: 'https://www.democracynow.org/embed/story/{year}/{month}/{day}/{slug}',
    aliases: [
      'https://www.democracynow.org/embed_show_v2/{width}/{year}/{month}/{day}/story/{slug}',
      'https://www.democracynow.org/{year}/{month}/{day}/{slug}',
    ],
  },
  {
    key: 'show',
    main: 'https://www.democracynow.org/embed/show/{year}/{month}/{day}',
    aliases: ['https://www.democracynow.org/shows/{year}/{month}/{day}'],
  },
  {
    key: 'headlines',
    main: 'https://www.democracynow.org/embed/headlines/{year}/{month}/{day}',
    aliases: ['https://www.democracynow.org/{year}/{month}/{day}/headlines'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const democracynow = /* @__PURE__ */ defineTable(embeds, embedOptions)
