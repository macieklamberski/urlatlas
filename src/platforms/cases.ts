import { expect } from 'bun:test'
import type { UrlReadOptions, UrlValue } from 'urlmason'
import type { FeedHint, Platform } from '../types.js'

// A feed URL and the hint its table gives it.
export type FeedClaimCase = [url: string, hint: FeedHint]

// A feed URL and the main URL it is rewritten to.
export type FeedMainUrlCase = [url: string, mainUrl: string]

// A page URL, the key of the row that reads it and the values the row reads.
export type PageCase = [url: string, key: string, params: Record<string, UrlValue>]

// An embed URL, the key of the row that reads it and the values the row reads.
export type EmbedCase = [url: string, key: string, params: Record<string, UrlValue>]

// An embed URL and the main URL it is rewritten to.
export type EmbedMainUrlCase = [url: string, mainUrl: string]

// A thumbnail URL, the key of the row that reads it and the values the row reads.
export type ThumbnailCase = [url: string, key: string, params: Record<string, UrlValue>]

// An image URL, the key of the row that reads it and the values the row reads.
export type ImageCase = [url: string, key: string, params: Record<string, UrlValue>]

// A video URL, the key of the row that reads it and the values the row reads.
export type VideoCase = [url: string, key: string, params: Record<string, UrlValue>]

// An audio URL, the key of the row that reads it and the values the row reads.
export type AudioCase = [url: string, key: string, params: Record<string, UrlValue>]

// A file URL, the key of the row that reads it and the values the row reads.
export type FileCase = [url: string, key: string, params: Record<string, UrlValue>]

type FeedTable = Pick<Platform['feeds'], 'readUrl' | 'getFeedHint' | 'getMainFeedUrl'>

type ReadTable = Pick<Platform['pages'], 'readUrl'>

type MainUrlTable = Pick<Platform['pages'], 'readUrl' | 'getMainUrl'>

// A test asserts a table fact, a URL spelled as its row's template writes it, with
// `isLenientMatch` false, and an edge spelling, one read only through a lenient mark, with true.

// The hint a feed table gives a URL, and whether it reads the URL through a mark.
export const expectFeedHint = (
  table: FeedTable,
  [url, hint]: FeedClaimCase,
  isLenientMatch: boolean,
): void => {
  const feed = table.readUrl(url)
  const result = {
    hint: table.getFeedHint(url),
    isLenientMatch: feed?.isLenientMatch ?? false,
  }

  expect(result).toEqual({ hint, isLenientMatch })
}

// The main URL a feed table writes for a URL, and whether it reads the URL through a mark.
export const expectMainFeedUrl = (
  table: FeedTable,
  [url, mainUrl]: FeedMainUrlCase,
  isLenientMatch: boolean,
): void => {
  const feed = table.readUrl(url)
  const result = {
    mainUrl: table.getMainFeedUrl(url),
    isLenientMatch: feed?.isLenientMatch ?? false,
  }

  expect(result).toEqual({ mainUrl, isLenientMatch })
}

// The main URL a table writes for a URL, and whether it reads the URL through a mark.
export const expectMainUrl = (
  table: MainUrlTable,
  [url, mainUrl]: EmbedMainUrlCase,
  isLenientMatch: boolean,
): void => {
  const read = table.readUrl(url)
  const result = { mainUrl: table.getMainUrl(url), isLenientMatch: read?.isLenientMatch ?? false }

  expect(result).toEqual({ mainUrl, isLenientMatch })
}

// The row a table reads a page or embed URL with, its values, and whether it reads the URL
// through a mark.
export const expectRead = (
  table: ReadTable,
  [url, key, params]: PageCase,
  isLenientMatch: boolean,
  options?: UrlReadOptions,
): void => {
  const read = table.readUrl(url, options)

  expect(read).toEqual(expect.objectContaining({ key, values: params, isLenientMatch }))
}

// The same read on a table whose every row writes `{scheme}`: the values also carry the scheme
// of the case's URL.
export const expectSchemeRead = (
  table: ReadTable,
  [url, key, params]: PageCase,
  isLenientMatch: boolean,
  options?: UrlReadOptions,
): void => {
  const scheme = url.slice(0, url.indexOf(':'))

  expectRead(table, [url, key, { scheme, ...params }], isLenientMatch, options)
}
