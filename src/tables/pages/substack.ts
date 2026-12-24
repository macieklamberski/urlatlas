import { isAnyOf } from 'trousse'
import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex, wordOrHyphenRegex } from '../../utils/urls.js'

export const hosts = { tenant: ['substack.com'] }

// The apex runs Substack itself, the app host names a publication in the path and the API host
// serves podcast feeds, so none is a publication and `/feed` answers 404 on each.
const appHosts = ['substack.com', 'open.substack.com', 'api.substack.com']

const isPublicationHost = (host: string): boolean => {
  return !isAnyOf(host, appHosts)
}

export const checks = { publication: digitsRegex, section: digitsRegex }
export const newsletterChecks = { host: isPublicationHost }
// A build on the site of a shared link reads the app host as either value below.
export const labelChecks = {
  username: (label: string): boolean => isPublicationHost(`${label}.substack.com`),
}
export const customDomainChecks = { customDomain: isPublicationHost }

// A profile on the apex names its user, and a section page its section by slug.
const pages = urlRows([
  {
    key: 'profile',
    main: '{scheme}://substack.com/@{username}{/tail*}',
    checks: { username: wordOrHyphenRegex },
  },
  { key: 'section', main: '{scheme}://{host}/s/{slug}{/tail*}', checks: newsletterChecks },
  { key: 'newsletter', main: '{scheme}://{host}{/tail*}', checks: newsletterChecks },
  // A link the app shares names the publication by the label of its host, as a profile does.
  {
    key: 'newsletter',
    main: '{scheme}://open.substack.com/pub/{username}{/tail*}',
    checks: { username: wordOrHyphenRegex },
  },
])

export const substack = definePageUrls(pages, { hosts, checks, lenient: { textCase: true } })
