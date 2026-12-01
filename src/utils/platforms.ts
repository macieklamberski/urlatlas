import type { Platform, PlatformTables } from '../types.js'

// A platform from its tables, with the host check that covers its feed and page tables both.
export const definePlatform = <const Tables extends PlatformTables>(
  tables: Tables,
): Tables & Pick<Platform, 'isOwnHost'> => {
  return {
    ...tables,
    isOwnHost: (url) => tables.feeds.isOwnHost(url) || tables.pages.isOwnHost(url),
  }
}
