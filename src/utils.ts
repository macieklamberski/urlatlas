import { getSubdomain, isAnyOf } from 'trousse'

export const digitsRegex = /^\d+$/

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
