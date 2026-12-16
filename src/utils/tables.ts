import {
  defineTable as defineUrlTable,
  type UrlRow,
  type UrlTable,
  type UrlTableOptions,
} from 'urlmason'

const lenientReads = {
  slashRun: true,
  hostWww: true,
}

// What the tables of each category set on top of their own options. A category's helper names its
// category and sets none of these itself, so a category is defined here and nowhere else.
const categories = {
  feeds: { lenient: lenientReads },
  pages: {
    lenient: lenientReads,
    isFallThrough: true,
  },
  favicons: {
    lenient: lenientReads,
    isFallThrough: true,
  },
  embeds: {},
  // A table no category helper builds, as the sites of a platform.
  plain: {},
} satisfies Record<string, UrlTableOptions>

export type UrlCategory = keyof typeof categories

// The table of one category. A build from values that name no scheme takes the table's default
// scheme, or https. A `lenient` mark the table sets wins over its category's.
export const defineCategoryTable = /* #__NO_SIDE_EFFECTS__ */ <const Row extends UrlRow>(
  category: UrlCategory,
  rows: Array<Row>,
  options: UrlTableOptions = {},
): UrlTable<Row['key'], Row> => {
  const { lenient, ...categoryOptions }: UrlTableOptions = categories[category]

  return defineUrlTable<Row>(rows, {
    ...options,
    ...categoryOptions,
    defaults: {
      scheme: 'https',
      ...options.defaults,
    },
    lenient: lenient ? { ...lenient, ...options.lenient } : options.lenient,
  })
}

// A table outside the categories, marked free of side effects so the build marks every table call
// as pure.
export const defineTable: typeof defineUrlTable = /* #__NO_SIDE_EFFECTS__ */ (rows, options) => {
  return defineCategoryTable('plain', rows, options)
}
