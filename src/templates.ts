import {
  decodePercent,
  encodePathSegment,
  escapeRegex,
  getQueryParamValues,
  isString,
  parseUrl,
  t,
} from 'trousse'
import locales from './locales.json' with { type: 'json' }
import type { UrlParams, UrlValue } from './types.js'
import {
  appendValue,
  encodeText,
  nonAsciiRegex,
  parseQuery,
  type QueryPair,
  sortPairs,
  toPair,
  toSearchParams,
  writeQuery,
} from './utils/queries.js'

export type TemplatePart = 'host' | 'path' | 'query'

export type MapText = (text: string) => string

// The pattern of a value, and of one character of it where a value can sit behind fixed text.
export type Capture = {
  source: string
  unit?: string
}

// A placeholder a pattern captures, with the part of the URL it sits in, and whether its value
// spans several path segments, as a list and the open tail do.
export type Captured = {
  name: string
  part: TemplatePart
  isList: boolean
}

// A parameter a template sets itself, as `alt=rss`, `id={id}` or the flag `rss`.
export type TemplateParam = {
  name: string
  value: string
  isFlag: boolean
  // The name as the template writes it, which a URL written as the template is spells the same way.
  writtenName: string
  // The pair as the template writes it: whole for a flag and a fixed value, `name=` where a value
  // fills it.
  pair: QueryPair
  isFilled: boolean
}

// A template read into its parts. Its text writes a list as `/{name*}` and the open tail as `/{*}`,
// in either spelling the template has.
export type ParsedTemplate = {
  text: string
  scheme: string
  host: string
  // The path without the open tail.
  path: string
  // The query as written, with its question mark.
  search?: string
  isRoot: boolean
  isOpen: boolean
  // The placeholders, a list as `name*`.
  names: Array<string>
  params: Array<TemplateParam>
}

export type CompiledParam = TemplateParam & {
  // The values the template takes, decoded, and the ones of a URL in its own spelling.
  regex: RegExp
  rawRegex: RegExp
}

export type CaptureIn = (part: TemplatePart) => (name: string, source: string) => string

export type CompiledTemplate = Omit<ParsedTemplate, 'params'> & {
  params: Array<CompiledParam>
  // The path matched on the decoded path without its trailing slash, with the open tail behind it
  // read as `tail`, and the path as the template writes it, for a URL read in its own spelling.
  readPathSource: string
  rawPathSource: string
  // Every placeholder is captured as `p{index}`, so a match is read back to its values.
  captureIn: CaptureIn
  getCaptured: (group: string) => Captured | undefined
  // The values of a match of the host and path, with the ones of the query, or undefined where the
  // query lacks a parameter the template sets.
  read: (
    groups: Record<string, string> | undefined,
    getSearchParams: () => URLSearchParams,
  ) => Record<string, UrlValue> | undefined
  // The value of each placeholder, or undefined where one has none.
  getValues: (params: UrlParams) => Record<string, UrlValue> | undefined
  // The URL the values of `getValues` write, or undefined where it is no URL.
  fill: (values: Record<string, UrlValue>) => string | undefined
}

export const placeholderRegex = /\{(\w+\*?)\}/g
export const trailingSlashRegex = /\/$/

const templateRegex = /^(https?|\{scheme\}):\/\/([^/?#]+)(\/[^?#]*)?(\?(?!\?)[^#]*)?$/i
const expressionRegex = /\{([^{}]*)\}/g
// The spellings of a placeholder: `{name}`, `{name*}` and `{*}` behind a slash, and `{/name*}`.
const plainExpressionRegex = /^(?:\w+\*?|\*)$/
const listExpressionRegex = /^\/(\w+)\*$/
const queryExpressionRegex = /^\?\w+\*$/
const strayPercentRegex = /%(?![0-9a-f]{2})/gi
// A scheme and host with no path, where a parser reads the path `/` before a query.
const pathlessBaseRegex = /^[^/]+:\/\/[^/]+$/
const ownGroupRegex = /^p\d+$/

// The characters that end a host in a URL, and in a root all but the path's slash.
const hostDelimiterRegex = /[/?#@\\]/
const rootDelimiterRegex = /[?#@\\]/

export const rootPlaceholder = '{root}'
export const schemePlaceholder = '{scheme}'
// The open tail: `{/tail*}` or `/{*}` at the end of a path, which checks see as the value `tail`.
export const openTailMark = '{*}'
export const openTailName = 'tail'

const openTailSuffix = `/${openTailMark}`
const captureGroupPrefix = 'p'
const multiSegmentCapture = '[^/]+(?:/[^/]+)*'
const anyDomainSource = '[^./]+(?:\\.[^./]+)+'
const pathCapture: Capture = { source: '[^/]+', unit: '[^/]' }
const queryCapture: Capture = { source: '.+', unit: '.' }
const labelCapture: Capture = { source: '[^./]+' }

export const isMultiSegment = (placeholder: string): boolean => {
  return placeholder.endsWith('*')
}

export const toBareName = (placeholder: string): string => {
  return isMultiSegment(placeholder) ? placeholder.slice(0, -1) : placeholder
}

// A list is one or more segments. An empty segment is dropped, as a doubled slash names the same
// page, and a value with no segment left is no value. A string is read as segments joined by `/`,
// and a list is no value of a placeholder of one segment.
const getPlaceholderValue = (params: UrlParams, placeholder: string): UrlValue | undefined => {
  const value = params[toBareName(placeholder)]

  if (!isMultiSegment(placeholder)) {
    return Array.isArray(value) ? undefined : value
  }

  const segments = (isString(value) ? value.split('/') : value)?.filter((segment) => segment)

  if (!segments?.length) {
    return
  }

  return segments
}

// A value as text, as a check sees it: a list as its segments joined by `/`.
export const toValueText = (value: UrlValue): string => {
  return Array.isArray(value) ? value.join('/') : value
}

// A path value as pages link it: a `%` that starts no escape becomes `%25` and non-ASCII is
// percent-encoded, while a valid escape keeps its spelling, so a caller can pass `caf%C3%A9`.
const encodePathValue = (value: string): string => {
  return encodePathSegment(value)
    .replace(strayPercentRegex, '%25')
    .replace(nonAsciiRegex, encodeURIComponent)
}

const encodePath = (value: UrlValue): string => {
  return Array.isArray(value) ? value.map(encodePathValue).join('/') : encodePathValue(value)
}

// A path decoded segment by segment, so `%40` and `@` compare equal. A decoded `%` and `/` are
// written back as `%25` and `%2F`, so `%252F` stays apart from `%2F` and no segment splits.
export const decodePath = (path: string): string => {
  if (!path.includes('%')) {
    return path
  }

  return path
    .split('/')
    .map((segment) => decodePercent(segment).replaceAll('%', '%25').replaceAll('/', '%2F'))
    .join('/')
}

// A query on a host with no path sits behind the slash of its root, as `example.com/?rss`.
export const writeBase = (base: string, pairs: Array<QueryPair>): string => {
  return pairs.length > 0 && pathlessBaseRegex.test(base) ? `${base}/` : base
}

// A template text with each placeholder and each piece of text around one written anew.
export const mapTemplate = (
  text: string,
  mapPlaceholder: MapText,
  mapLiteral: MapText = (literal) => literal,
): string => {
  return text
    .split(placeholderRegex)
    .map((piece, index) => (index % 2 === 1 ? mapPlaceholder(piece) : mapLiteral(piece)))
    .join('')
}

// A value behind another value and fixed text never holds that text with more of the value after
// it: the value in front takes all it can. A pattern that says so reads a long run of the fixed
// text once, where one that does not tries every split of it.
const toLaterSource = ({ unit }: Capture, separator: string): string | undefined => {
  // The value in front can only take fixed text it can hold, as text without a slash in a path.
  if (!unit || !new RegExp(`^(?:${unit})+$`).test(separator)) {
    return
  }

  // Text free of the fixed text, then an end no longer than it, which can be the fixed text.
  return `(?:(?!${escapeRegex(separator)})${unit})*${unit}{1,${separator.length}}`
}

// A placeholder becomes the capture, the text around it a literal, decoded for a path so an
// encoded brace in it stays a literal, and encoded for a raw query value as the template writes it.
export const toRegexSource = (
  text: string,
  wrapCapture: (name: string, source: string) => string,
  capture: Capture,
  captures: Record<string, string> = {},
  mapLiteral: MapText = (literal) => literal,
  patterns: Record<string, string> = {},
): string => {
  const pieces = text
    .split(placeholderRegex)
    .map((piece, index) => (index % 2 === 1 ? piece : mapLiteral(piece)))

  return pieces
    .map((piece, index) => {
      if (index % 2 === 0) {
        return escapeRegex(piece)
      }

      const frontPattern = index > 1 ? patterns[pieces[index - 2]] : undefined
      // A value in front that its pattern ends before the fixed text leaves the rest to this one.
      const isFreed =
        frontPattern !== undefined && !new RegExp(`^${frontPattern}$`, 'i').test(pieces[index - 1])
      const laterSource =
        index > 1 && !isFreed ? toLaterSource(capture, pieces[index - 1]) : undefined

      return wrapCapture(piece, captures[piece] ?? patterns[piece] ?? laterSource ?? capture.source)
    })
    .join('')
}

// A template in the one spelling the engine reads: `{/name*}` as `/{name*}` and `{/tail*}` as
// `/{*}`. Any other operator or modifier is refused.
const toTemplateText = (template: string): string => {
  return template.replace(expressionRegex, (expression, body: string) => {
    if (plainExpressionRegex.test(body)) {
      return expression
    }

    const listName = listExpressionRegex.exec(body)?.[1]

    if (listName !== undefined) {
      return listName === openTailName ? openTailSuffix : `/{${listName}*}`
    }

    // A passed query is no part of the core, so `{?query*}` is refused as `?{query}` is.
    if (queryExpressionRegex.test(body)) {
      throw new Error(t(locales.errors.invalidFeedTemplate, { template }))
    }

    throw new Error(t(locales.errors.unsupportedTemplateExpression, { template, expression }))
  })
}

// A template as its scheme, host, path and query parameters, in either spelling.
export const parseTemplate = (template: string): ParsedTemplate => {
  const text = toTemplateText(template)
  const isRoot = text.startsWith(rootPlaceholder)
  // A `{root}` template reads as one on `{host}`: a tenant serves from its origin.
  const match = templateRegex.exec(isRoot ? text.replace(rootPlaceholder, 'https://{host}') : text)

  if (!match) {
    throw new Error(t(locales.errors.invalidFeedTemplate, { template }))
  }

  const [, scheme, host, givenPath = '', search] = match
  const isOpen = givenPath.endsWith(openTailSuffix)
  const entries = search ? [...toSearchParams(parseQuery(search))] : []

  // A placeholder fills a value and never names a parameter, as `?{query}` or `?%7Bquery%7D`.
  if (entries.some(([name]) => name.includes('{'))) {
    throw new Error(t(locales.errors.invalidFeedTemplate, { template }))
  }

  // A name with no value, such as `?rss`, is a flag, built with no value.
  const flagNames = entries.filter(([, value]) => !value).map(([name]) => name)
  const params = entries.map(([name, value]): TemplateParam => {
    const isFlag = flagNames.includes(name)
    const isFilled = !isFlag && value.includes('{')
    const writtenName = encodeText(name)
    const writtenValue = isFilled ? '' : encodeText(value)
    const param: TemplateParam = {
      name,
      value,
      isFlag,
      writtenName,
      pair: toPair(isFlag ? writtenName : `${writtenName}=${writtenValue}`),
      isFilled,
    }

    return param
  })
  const paramNames = params.map((param) => param.name)

  // A parameter the template names twice, as `types=page&types=post`, has no one value to read.
  if (paramNames.some((name, index) => paramNames.indexOf(name) !== index)) {
    throw new Error(t(locales.errors.invalidFeedTemplate, { template }))
  }

  return {
    text,
    scheme,
    host,
    path: isOpen ? givenPath.slice(0, -openTailSuffix.length) : givenPath,
    search,
    isRoot,
    isOpen,
    names: [...text.matchAll(placeholderRegex)].map(([, name]) => name),
    params,
  }
}

// A parsed template as the patterns that read a URL and the function that writes one. A value of
// two in one path segment whose check is a pattern is read by that pattern, as `pathPatterns`
// gives it.
export const compileTemplate = (
  parsed: ParsedTemplate,
  pathPatterns: Record<string, string> = {},
): CompiledTemplate => {
  const { scheme, host, path, isRoot, isOpen, names } = parsed
  const captured: Array<Captured> = []
  const captureIn: CaptureIn = (part) => {
    return (name, source) => {
      captured.push({
        name: toBareName(name),
        part,
        isList: part === 'path' && isMultiSegment(name),
      })

      return `(?<${captureGroupPrefix}${captured.length - 1}>${source})`
    }
  }
  // A host pattern can hold a named group of its own, which is no value of the template.
  const getCaptured = (group: string): Captured | undefined => {
    if (!ownGroupRegex.test(group)) {
      return
    }

    return captured[Number(group.slice(captureGroupPrefix.length))]
  }
  const params = parsed.params.map((param): CompiledParam => {
    const source = toRegexSource(param.value, captureIn('query'), queryCapture)
    const rawSource = toRegexSource(param.value, captureIn('query'), queryCapture, {}, encodeText)

    return {
      ...param,
      regex: new RegExp(`^${source}$`, 'i'),
      rawRegex: new RegExp(`^${rawSource}$`, 'd'),
    }
  })
  const multiSegmentCaptures = Object.fromEntries(
    names.filter(isMultiSegment).map((name) => [name, multiSegmentCapture]),
  )
  const pathSource = toRegexSource(
    path.replace(trailingSlashRegex, ''),
    captureIn('path'),
    pathCapture,
    multiSegmentCaptures,
    decodePath,
    pathPatterns,
  )
  // A template with no path is a site, which a URL names with or without the slash of its root.
  const rawPathSource = path
    ? toRegexSource(
        path,
        captureIn('path'),
        pathCapture,
        multiSegmentCaptures,
        undefined,
        pathPatterns,
      )
    : '/?'
  // An open tail is every segment behind the path, an empty one included, as pages link them.
  const readPathSource = isOpen
    ? `${pathSource}(?:/${captureIn('path')(`${openTailName}*`, '.*')})?`
    : pathSource

  // A name the template holds twice keeps the first value read.
  const readGroups = (values: Record<string, UrlValue>, groups: Record<string, string> = {}) => {
    for (const [group, value] of Object.entries(groups)) {
      const groupCaptured = getCaptured(group)

      if (!groupCaptured || values[groupCaptured.name] !== undefined) {
        continue
      }

      // A group left unset holds no value.
      if (groupCaptured.part !== 'path' || !isString(value)) {
        values[groupCaptured.name] = value

        continue
      }

      // The path is matched with a decoded `%` and `/` written as `%25` and `%2F`, so a value
      // decodes once more to `100%` and `a/b`, and a list is cut at the slashes left.
      values[groupCaptured.name] = groupCaptured.isList
        ? value
            .split('/')
            .filter((segment) => segment)
            .map(decodePercent)
        : decodePercent(value)
    }
  }

  const read: CompiledTemplate['read'] = (groups, getSearchParams) => {
    const values: Record<string, UrlValue> = {}

    readGroups(values, groups)

    // A tail is read as a list: without its empty segments, and one with no segment left, as after
    // a doubled slash, is no value.
    if (isOpen && !values[openTailName]?.length) {
      delete values[openTailName]
    }

    for (const { name, isFlag, regex } of params) {
      const [value] = getQueryParamValues(getSearchParams(), name, { preserveEmptyValues: isFlag })

      if (value === undefined) {
        return
      }

      const queryMatch = regex.exec(value)

      if (!queryMatch) {
        return
      }

      readGroups(values, queryMatch.groups)
    }

    return values
  }

  // An empty value is no value: a host label or path segment left empty builds a broken URL, as
  // `/t//feed`, and a query value left empty a feed the page does not name, as `?videoChannelId=`.
  const getValues: CompiledTemplate['getValues'] = (givenParams) => {
    const values: Record<string, UrlValue> = {}

    for (const name of names) {
      const value = getPlaceholderValue(givenParams, name)

      if (!value) {
        return
      }

      values[name] = value
    }

    return values
  }

  const fill: CompiledTemplate['fill'] = (values) => {
    const fillPlaceholders = (text: string, encode: (value: UrlValue) => string = toValueText) => {
      return text.replace(placeholderRegex, (_placeholder, name: string) => encode(values[name]))
    }
    const pairs: Array<QueryPair> = []

    for (const own of params) {
      if (!own.isFilled) {
        pairs.push(own.pair)

        continue
      }

      pairs.push(appendValue(own.pair, encodeText(fillPlaceholders(own.value))))
    }

    // A host reads in any case, so a value that fills a host label is written in lowercase.
    const filledHost = isRoot ? '' : fillPlaceholders(host).toLowerCase()
    // A root is written as given, without the trailing slash the path brings.
    const origin = isRoot
      ? fillPlaceholders(rootPlaceholder).replace(trailingSlashRegex, '')
      : `${fillPlaceholders(scheme)}://${filledHost}`
    // A value carried into a host or a root from a path, as `a/b`, would move the URL to another
    // host that still parses, so a delimiter there builds nothing.
    const isMoved = isRoot ? rootDelimiterRegex.test(origin) : hostDelimiterRegex.test(filledHost)

    if (isMoved) {
      return
    }

    const base = writeBase(`${origin}${fillPlaceholders(path, encodePath)}`, pairs)
    const url = `${base}${writeQuery(sortPairs(pairs))}`

    // A host label and a root are written as given, so a value can hold a space no URL takes.
    if (!parseUrl(url)) {
      return
    }

    return url
  }

  return {
    ...parsed,
    params,
    readPathSource,
    rawPathSource,
    captureIn,
    getCaptured,
    read,
    getValues,
    fill,
  }
}

// The URL a template writes from the values given, or undefined where one is missing or empty.
export const buildUrl = (
  template: CompiledTemplate,
  params: UrlParams = {},
): string | undefined => {
  const values = template.getValues(params)

  if (!values) {
    return
  }

  return template.fill(values)
}

// The patterns `readUrl` matches a host and path with, made on its first read of a template.
const readRegexes = new WeakMap<CompiledTemplate, RegExp>()

// The values of a URL the template takes, the open tail among them as `tail`, or undefined. A
// `{host}` or `{domain}` reads any domain and every other host placeholder one label.
export const readUrl = (
  template: CompiledTemplate,
  url: string,
): Record<string, UrlValue> | undefined => {
  const parsedUrl = parseUrl(url)

  if (!parsedUrl) {
    return
  }

  let regex = readRegexes.get(template)

  if (!regex) {
    const hostCaptures = { host: anyDomainSource, domain: anyDomainSource }
    const hostSource = toRegexSource(
      template.host,
      template.captureIn('host'),
      labelCapture,
      hostCaptures,
    )

    regex = new RegExp(`^${hostSource}${template.readPathSource}$`, 'i')
    readRegexes.set(template, regex)
  }

  const hostPath = parsedUrl.hostname + decodePath(parsedUrl.pathname)
  const match = regex.exec(hostPath.replace(trailingSlashRegex, ''))

  if (!match) {
    return
  }

  const values = template.read(match.groups, () => parsedUrl.searchParams)

  if (!values) {
    return
  }

  if (template.scheme === schemePlaceholder) {
    values.scheme = parsedUrl.protocol.slice(0, -1)
  }

  return values
}
