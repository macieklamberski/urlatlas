import type { Platform, PlatformBase } from '../types.js'

// A platform from its tables, with the host check that covers its feed and page tables both.
export const definePlatform = /* #__NO_SIDE_EFFECTS__ */ <const Base extends PlatformBase>(
  base: Base,
): Platform<Base> => {
  return {
    ...base,
    isOwnHost: (url) => base.feeds.isOwnHost(url) || base.pages.isOwnHost(url),
  }
}
