import {
  coerceArray,
  isBrandDomainOf,
  isHostname,
  isRegionHostOf,
  isString,
  startsWithAnyOf,
} from 'trousse'
import type { UrlHostCheck, UrlValues } from 'urlmason'

export const digitsRegex = /^\d+$/
// A year of four digits.
export const yearRegex = /^\d{4}$/
// Two digits, as a month or a day with its leading zero.
export const twoDigitsRegex = /^\d{2}$/
// Digits, with an optional minus in front.
export const signedDigitsRegex = /^-?\d+$/
// One or more characters, none of them a slash.
export const slashlessRegex = /^[^/]+$/
// One or more characters, none of them a dot.
export const dotlessRegex = /^[^.]+$/
// Any characters, none of them a dot, or nothing at all.
export const dotlessOrEmptyRegex = /^[^.]*$/
// One or more characters, none of them an ampersand.
export const ampersandlessRegex = /^[^&]+$/
// One or more characters, none of them a question mark.
export const questionlessRegex = /^[^?]+$/
// A whole number from 1 up, with no leading zero.
export const positiveIntegerRegex = /^[1-9]\d*$/
// Letters, digits and underscores.
export const wordRegex = /^\w+$/
// Letters, digits, underscores and hyphens.
export const wordOrHyphenRegex = /^[\w-]+$/
// Letters, digits, underscores, dots and hyphens.
export const wordDotOrHyphenRegex = /^[\w.-]+$/
// Letters and digits.
export const alphanumericRegex = /^[a-z0-9]+$/i
// Letters, digits and hyphens.
export const alphanumericOrHyphenRegex = /^[a-z0-9-]+$/i
// Hex digits and hyphens.
export const hexOrHyphenRegex = /^[0-9a-f-]+$/i
// A slug with a number at its end, as `spring-market-42`.
export const slugIdRegex = /^.+-\d+$/
// A file name ending in `.php`.
export const phpFileRegex = /^.*\.php$/i
// A folder path with no script in it. A script such as `index.php` is a file in the install folder,
// never a folder of its own.
export const isInstallFolder = (base: string): boolean => {
  return !base.split('/').some((segment) => phpFileRegex.test(segment))
}

// A file name with no slash or colon, ending in an extension it names `extension`.
export const extensionFileNameRegex = /^[^/:]+\.(?<extension>\w+)$/
// A file name ending in `.htm` or `.html`.
export const htmlFileRegex = /^.*\.html?$/i
// Hex digits, as an id written in base 16.
export const hexRegex = /^[0-9a-f]+$/i
// `v` and digits, as a version written `v4`.
export const versionRegex = /^v\d+$/
// `v`, digits and dots, as a version written `v2.5`.
export const dottedVersionRegex = /^v[\d.]+$/
export const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

// A value a row writes as the whole host of a URL. A trailing dot names the same host in DNS, but
// the URL keeps it, so `social.example.com.` builds a feed URL no page links.
export const isWholeHost = (value: string): boolean => {
  return isHostname(value) && !value.endsWith('.')
}

// A build hook that drops a value a row writes as the whole host when it is no whole host. A check
// on that value sees only the part before a port, so `alice:8080` passes one and builds the port.
export const dropMalformedHost = (name: string): ((values: UrlValues) => UrlValues) => {
  return (values: UrlValues): UrlValues => {
    const value = values[name]

    if (value === undefined || (isString(value) && isWholeHost(value))) {
      return values
    }

    return { ...values, [name]: undefined }
  }
}

export type BrandDomainOptions = {
  subdomains?: Array<string> // An empty string is the bare domain
}

// A host entry for a brand's own domain under any ending, as `example.de`, `example.co.uk` and
// `example.com.br`, and for no host under one, as `www.example.de` or `example.example.de`.
// `subdomains` lists the hosts to take in place of the bare domain: `['', 'www']` takes both.
export const getBrandDomainCheck = /* #__NO_SIDE_EFFECTS__ */ (
  brands: string | Array<string>,
  { subdomains = [''] }: BrandDomainOptions = {},
): UrlHostCheck => {
  const prefixes = coerceArray(brands).map((brand) => `${brand}.`)
  const labels = subdomains.map((subdomain) => subdomain && `${subdomain}.`)

  const isBrandDomain = (domain: string): boolean => {
    const parent = domain.slice(domain.indexOf('.') + 1)

    return (
      startsWithAnyOf(domain, prefixes) &&
      isBrandDomainOf(`https://${domain}`, brands) &&
      !isBrandDomainOf(`https://${parent}`, brands)
    )
  }

  return (host) => {
    return labels.some((label) => {
      return host.toLowerCase().startsWith(label) && isBrandDomain(host.slice(label.length))
    })
  }
}

// A host entry for a country code in front of a domain, as `de.example.com` or `mx.example.com`,
// and for no host whose label names no country, as `go.example.com`.
export const getRegionHostCheck = /* #__NO_SIDE_EFFECTS__ */ (domain: string): UrlHostCheck => {
  return (host) => isRegionHostOf(`https://${host}`, domain)
}

// The action of a forum script that opens a member's page, as `?action=profile`.
export const profileActionRegex = /^profile$/i
// The action of a script that opens one of its entries, as `?op=view`.
export const viewActionRegex = /^view$/i
