import { decodeFormPart, decodePercent, isString, parseUrl, setKey } from 'trousse'
import type { UrlReadOptions, UrlRow, UrlTable, UrlValue, UrlValues } from 'urlmason'
import type { PlatformTableOptions } from '../types.js'
import type { ExactRow } from './rows.js'
import { defineTable } from './tables.js'

const reservedNameRegex = /\{\+(\w+)\}/g
// An ASCII character escaped any number of times, as `%26` or `%2526`.
const asciiEscapeRegex = /%(?:25)*([0-7][\da-f])/gi
// What is left after it, as `%EF%BC%9F`, a full-width `?`.
const escapeRunRegex = /(?:%[\da-f]{2})+/gi
// An HTML entity of `=`, by name or by number, whose `;` can be missing.
const equalsEntityRegex = /&(?:amp;)*(?:equals|#0*61|#x0*3d);?/gi
// A separator with a parameter right behind it. A search text can hold a `;` and a `=` apart from
// each other, as `ccl=se:"Mathematics ;" and au:''`.
// A name behind a `?` can hold a slash, and one behind another separator cannot, so the path
// `Q&A/key=1.txt` holds no parameter.
const innerQueryRegex =
  /\?\s*[^\s?&;#=:"'(),][^ ?&;#=:"'(),]* *=|[&;#]\s*[^\s/?&;#=:"'(),][^ /?&;#=:"'(),]* *=/
// An `&` of a link's markup, which leaves `amp;` before the next name.
const ampersandEntityRegex = /^(?:amp;)+/i

// The names a row reads with `{+name}`, which urlmason returns as written, escapes included.
const getReservedNames = (row: UrlRow): Array<string> => {
  const templates = [row.main, ...(row.aliases ?? [])]

  return templates.flatMap((template) => {
    return [...template.matchAll(reservedNameRegex)].map(([, name]) => name)
  })
}

// A read with its `{+name}` values decoded. An escape that does not decode stays as written.
const decodeReservedValues = <Match extends { row: UrlRow; values: UrlValues }>(
  match: Match,
): Match => {
  const values: UrlValues = { ...match.values }

  for (const name of getReservedNames(match.row)) {
    const value = values[name]

    if (isString(value)) {
      setKey(values, name, decodePercent(value))
    }
  }

  return { ...match, values }
}

// Whether a path or a value carries a query of its own in any escaping, as the path
// `/issues.atom%3Ffeed_token%3Dabc`. No row declares its parameters, and one can be a token.
const hasInnerQuery = (text: string): boolean => {
  const decoded = text
    .replace(asciiEscapeRegex, (_, hex: string) => String.fromCharCode(Number.parseInt(hex, 16)))
    .replace(escapeRunRegex, (run) => decodePercent(run))
    .normalize('NFKC')
    .replace(equalsEntityRegex, '=')

  return innerQueryRegex.test(decoded)
}

const getValueText = (value: UrlValue | undefined): string => {
  if (value === undefined || isString(value)) {
    return value ?? ''
  }

  return (Array.isArray(value) ? value : Object.values(value).flat()).join('/')
}

// `queryParams` matches every query parameter of a table whose rows write an open query, as
// `{?query*}`, which would take any other parameter too.
export type PageTableOptions = PlatformTableOptions & {
  queryParams?: RegExp
}

// One table of a platform's page URLs. A row that refuses a URL, by a check or by a parameter
// that tells rows apart, passes it to the next row that fits, so a looser row can take it. A read
// returns every value decoded, a `{+name}` value too, so `Win%2064/Release` reads as
// `Win 64/Release` and a build encodes it once.
//
// A main URL holds only the query parameters and the fragment its row writes, since any other part
// can be a private token. A row writes each part its page needs to open, and never a token.
export const definePageUrls = /* #__NO_SIDE_EFFECTS__ */ <const Row extends UrlRow>(
  rows: Array<ExactRow<Row, UrlRow>>,
  { queryParams, ...options }: PageTableOptions = {},
): UrlTable<Row['key'], Row> => {
  const table = defineTable<Row>(rows, {
    ...options,
    lenient: { slashRun: true, hostWww: true, ...options.lenient },
    isFallThrough: true,
    isQueryKept: false,
    isFragmentKept: false,
  })

  const isKeptPair = (pair: string): boolean => {
    const [name] = pair.split('=')
    const parts = options.lenient?.semicolonSeparator ? pair.split(';') : [pair]

    if (parts.some((part) => hasInnerQuery(part.replace(ampersandEntityRegex, '')))) {
      return false
    }

    return queryParams?.test(decodeFormPart(name)) ?? true
  }

  // A parameter with a second query glued on, as `Itemid=8?format=feed`, is read up to its `?`. One
  // that holds a query in another way, as `view=list%26a%3Db`, is read as absent, and so is one a
  // table with an open query does not name.
  const cutQuery = (url: string): string => {
    const parsedUrl = parseUrl(url)

    if (!parsedUrl?.search) {
      return url
    }

    const query = parsedUrl.search.slice(1)
    const pairs = query.split('&').map((pair) => {
      const [ownPair] = hasInnerQuery(pair) ? pair.split('?') : [pair]

      return queryParams ? ownPair.replace(ampersandEntityRegex, '') : ownPair
    })
    const keptQuery = pairs.filter(isKeptPair).join('&')

    if (keptQuery === query) {
      return url
    }

    parsedUrl.search = keptQuery

    return parsedUrl.href
  }

  const readUrl: typeof table.readUrl = (url: string, readOptions?: UrlReadOptions) => {
    const match = table.readUrl(cutQuery(url), readOptions)

    if (!match) {
      return
    }

    // A row can split a parameter's name over two values, as `{id}_{slug}` does with `feed_token`.
    const values: UrlValues = match.values
    const texts = Object.values(values).map(getValueText)

    if ([...texts, texts.join('_')].some(hasInnerQuery)) {
      return
    }

    return decodeReservedValues(match)
  }

  // A main URL is written for a URL the table reads, so it holds no value a read refuses. The path
  // a row takes with `{/tail*}` is no value, and it holds no query either.
  const getMainUrl: typeof table.getMainUrl = (url, mainOptions) => {
    if (!readUrl(url, mainOptions) || hasInnerQuery(parseUrl(url)?.pathname ?? '')) {
      return
    }

    return table.getMainUrl(cutQuery(url), mainOptions)
  }

  return { ...table, readUrl, getMainUrl }
}
