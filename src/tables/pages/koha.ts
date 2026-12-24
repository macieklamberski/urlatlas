import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex, viewActionRegex } from '../../utils/urls.js'

export const hosts = { tenant: ['kohacatalog.com'] }

// A search names its terms in a non-empty `q` or `limit`, in any case as the table reads its other
// query names, and a search page with neither is a catalog page. A check sees the query as its
// names and values joined by commas.
const searchTermsRegex = /(?:^|,)(?:q|limit),(?!,|$)/i

const hasSearchTerms = (_host: string, values: Record<string, string | undefined>): boolean => {
  return searchTermsRegex.test(values.query ?? '')
}

// A list is named by its shelf number, which is digits.
export const checks = { shelfNumber: digitsRegex, recordId: digitsRegex }

// Every OPAC page is a script under `/cgi-bin/koha/`, as `opac-main.pl` or `opac-detail.pl`. A
// search page's paging, sort and format stay out of its query, as Koha's feed link drops them.
const pages = urlRows([
  {
    key: 'search',
    main: '{scheme}://{host}{/base*}/cgi-bin/koha/opac-search.pl{?count,format,offset,sort_by,query*}',
    checks: { host: hasSearchTerms },
  },
  // A list opens by its `op`, and a URL without one lists every list.
  {
    key: 'list',
    main: '{scheme}://{host}{/base*}/cgi-bin/koha/opac-shelves.pl?op={op}&shelfnumber={shelfNumber}',
    checks: { op: viewActionRegex },
  },
  {
    key: 'list',
    main: '{scheme}://{host}{/base*}/cgi-bin/koha/opac-shelves.pl?shelfnumber={shelfNumber}',
  },
  { key: 'comments', main: '{scheme}://{host}{/base*}/cgi-bin/koha/opac-showreviews.pl' },
  {
    key: 'opac',
    main: '{scheme}://{host}{/base*}/cgi-bin/koha/opac-{script}.pl?biblionumber={recordId}',
  },
  {
    key: 'opac',
    main: '{scheme}://{host}{/base*}/cgi-bin/koha/opac-{script}.pl?authid={recordId}',
  },
  // A search that names its order or its count twice keeps its terms, and builds no search feed.
  {
    key: 'opac',
    main: '{scheme}://{host}{/base*}/cgi-bin/koha/opac-{script}.pl{?query*}',
    checks: { host: hasSearchTerms },
  },
  { key: 'opac', main: '{scheme}://{host}{/base*}/cgi-bin/koha/opac-{script}.pl' },
])

// The terms, the paging and the order of a search, and the record or the list of another page.
const queryParamsRegex =
  /^(?:q|idx|op|limit|tag|count|format|offset|sort_by|shelfnumber|biblionumber|authid)$/i

export const koha = definePageUrls(pages, {
  hosts,
  checks,
  queryParams: queryParamsRegex,
  lenient: { textCase: true, tenantWww: true },
})
