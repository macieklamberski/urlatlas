import { escapeRegex, getSubdomain, isAnyOf } from 'trousse'

export const digitsRegex = /^\d+$/
// One or more characters, none of them a dot.
export const dotlessRegex = /^[^.]+$/
// A whole number from 1 up, with no leading zero.
export const positiveIntegerRegex = /^[1-9]\d*$/
// Letters, digits and underscores.
export const wordRegex = /^\w+$/
// Letters, digits, underscores and hyphens.
export const wordOrHyphenRegex = /^[\w-]+$/
// Letters, digits, underscores, dots and hyphens.
export const wordDotOrHyphenRegex = /^[\w.-]+$/
// Letters, digits and hyphens.
export const alphanumericOrHyphenRegex = /^[a-z0-9-]+$/i
// Hex digits and hyphens.
export const hexOrHyphenRegex = /^[0-9a-f-]+$/i
// A file name ending in `.php`.
export const phpFileRegex = /^.*\.php$/i
// A file name ending in `.htm` or `.html`.
export const htmlFileRegex = /^.*\.html?$/i
export const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

// A brand's domain under any top-level domain of two or more letters, or under a `co.` or `com.`
// country second level, as `example.de`, `example.cat`, `example.co.uk` and `example.com.br`.
export const getBrandDomainRegex = (brand: string): RegExp => {
  return new RegExp(`^${escapeRegex(brand)}\\.(?:[a-z]{2,}|(?:co|com)\\.[a-z]{2})$`)
}

// The subdomain a platform gives one of its users: a single label other than `www`, which is the
// platform's own site everywhere.
export const getTenantSubdomain = (
  url: string | URL,
  tenantDomains: Array<string | RegExp>,
): string | undefined => {
  const subdomain = getSubdomain(url, tenantDomains)

  if (!subdomain || subdomain.includes('.')) {
    return
  }

  if (isAnyOf(subdomain, 'www')) {
    return
  }

  return subdomain
}
