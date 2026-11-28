import type { UrlValue } from 'urlmason'
import type { FeedHint } from '../types.js'

// A feed URL and the hint its table gives it.
export type FeedClaimCase = [url: string, hint: FeedHint]

// A feed URL and the main URL it is rewritten to.
export type FeedMainUrlCase = [url: string, mainUrl: string]

// A page URL, the key of the row that reads it and the values the row reads.
export type PageCase = [url: string, key: string, params: Record<string, UrlValue>]

// A player URL, the key of the row that reads it and the values the row reads.
export type PlayerCase = [url: string, key: string, params: Record<string, UrlValue>]

// A player URL and the main URL it is rewritten to.
export type PlayerMainUrlCase = [url: string, mainUrl: string]
