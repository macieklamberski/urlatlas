import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { alphanumericOrHyphenRegex, digitsRegex } from '../../utils/urls.js'

export const hosts = { exact: ['sverigesradio.se', 'www.sverigesradio.se'] }

// An id on api.sr.se is digits, and a word in its place answers 400.
export const checks = {
  programId: digitsRegex,
  podId: digitsRegex,
  groupId: digitsRegex,
  areaId: digitsRegex,
  // A slug on public-api.sr.se is letters, digits and hyphens: a file such as robots.txt answers
  // 404.
  slug: alphanumericOrHyphenRegex,
}

// A legacy page names its program by id alone, on any path. A program page redirects to
// /poddar/{slug}.
const pages = urlRows([
  { key: 'legacy-program', main: '{scheme}://{host}{/tail*}?programid={programId}' },
  { key: 'program', main: '{scheme}://{host}/poddar/{slug}{/tail*}' },
  { key: 'program', main: '{scheme}://{host}/{slug}{/tail*}' },
])

export const sverigesRadio = definePageUrls(pages, { hosts, checks, lenient: { textCase: true } })
