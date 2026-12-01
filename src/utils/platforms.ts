import type { Platform, PlatformBase } from '../types.js'

// A platform from its tables, with the host check that covers its feed and page tables both.
/* @__NO_SIDE_EFFECTS__ */
export const definePlatform = <const Base extends PlatformBase>(base: Base): Platform<Base> => {
  return {
    ...base,
    isOwnHost: (url) => base.feeds.isOwnHost(url) || base.pages.isOwnHost(url),
  }
}

// A table with some of its methods replaced, as a feed table whose hint reads a query no row can.
/* @__NO_SIDE_EFFECTS__ */
export const withMethods = <Table extends object, Methods extends object>(
  table: Table,
  methods: Methods,
): Omit<Table, keyof Methods> & Methods => {
  return { ...table, ...methods }
}
