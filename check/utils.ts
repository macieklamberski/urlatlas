import { type Browser, chromium } from 'playwright'
import { coerceArray, decodePercent, isHostOrSubdomainOf, isString, parseUrl, sleep } from 'trousse'
import * as constants from './constants.js'

const timeoutMs = 30_000
const delayMs = 1_000
const userAgent = 'Urlatlas (https://github.com/macieklamberski/urlatlas)'
// Akamai on GCS-web answers 403 to the headless shell and to a user agent that names HeadlessChrome.
// The full Chromium build in headless mode with a desktop Chrome user agent passes.
const browserUserAgent =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36'

const retryDelaysMs = [1_000, 3_000, 7_000]
const fallbackStatuses = [403, 408, 413, 429, 500, 502, 503, 504]
// Some hosts answer a client that does not look like a browser with 404.
// A retry does not change that, so a 404 goes to the browser without one.
const browserFallbackStatuses = [...fallbackStatuses, 404]

type FetchResult = {
  status: number
  contentType: string
  body: string
}

// Reddit answers 429 past one anonymous request per minute per IP.
const redditGapMs = 61_000
let redditNextAt = 0

const waitForReddit = async (url: string) => {
  if (!isHostOrSubdomainOf(url, 'reddit.com')) {
    return
  }

  const waitMs = redditNextAt - Date.now()
  redditNextAt = Math.max(redditNextAt, Date.now()) + redditGapMs

  if (waitMs > 0) {
    await sleep(waitMs)
  }
}

const fetchOnce = async (url: string) => {
  await waitForReddit(url)

  return fetch(url, {
    headers: { 'User-Agent': userAgent },
    signal: AbortSignal.timeout(timeoutMs),
    proxy: constants.fetchProxy,
  })
}

const fetchWithRetry = async (url: string): Promise<FetchResult> => {
  let response = await fetchOnce(url)

  for (const retryDelayMs of retryDelaysMs) {
    if (!fallbackStatuses.includes(response.status)) {
      break
    }
    await sleep(retryDelayMs)
    response = await fetchOnce(url)
  }

  return {
    status: response.status,
    contentType: response.headers.get('content-type') ?? '',
    body: await response.text(),
  }
}

const fetchWithBrowser = async (url: string): Promise<FetchResult> => {
  const context = await (await getBrowser()).newContext({ userAgent: browserUserAgent })
  try {
    const page = await context.newPage()
    const response = await page.goto(url, {
      timeout: timeoutMs,
      waitUntil: 'domcontentloaded',
    })

    if (!response) {
      throw new Error('No response from browser')
    }

    return {
      status: response.status(),
      contentType: (await response.headerValue('content-type')) ?? '',
      body: await response.text(),
    }
  } finally {
    await context.close()
  }
}

export const fetchWithFallback = async (url: string): Promise<FetchResult> => {
  try {
    const result = await fetchWithRetry(url)
    if (!browserFallbackStatuses.includes(result.status)) {
      return result
    }
    try {
      return await fetchWithBrowser(url)
    } catch {
      return result
    }
  } catch {
    return await fetchWithBrowser(url)
  }
}

let browser: Browser | undefined

const parseProxy = (url: string | undefined) => {
  if (!url) {
    return
  }
  const parsed = parseUrl(url)

  if (!parsed) {
    return
  }

  return {
    server: `${parsed.protocol}//${parsed.host}`,
    username: parsed.username ? decodePercent(parsed.username) : undefined,
    password: parsed.password ? decodePercent(parsed.password) : undefined,
  }
}

const getBrowser = async () => {
  if (!browser) {
    browser = await chromium.launch({
      channel: 'chromium',
      proxy: parseProxy(constants.fetchProxy),
    })
  }
  return browser
}

const closeBrowser = async () => {
  await browser?.close()
  browser = undefined
}

// The key of the map of deprecated platforms in a check list, by block name, each with its
// reason and the date a probe found its feeds gone. A listed block keeps its samples, and none of
// them is fetched.
export const deprecationsKey = '_deprecations'

// The sample URLs of each block of a check list. A kind with no public sample holds `false` in
// place of its URLs.
export const getCheckedPlatforms = (
  checkList: Record<string, Record<string, unknown>>,
): Array<[string, Array<string>]> => {
  const deprecations = checkList[deprecationsKey] ?? {}

  return Object.entries(checkList)
    .filter(([platform]) => platform !== deprecationsKey && !Object.hasOwn(deprecations, platform))
    .map(([platform, kinds]) => {
      return [platform, Object.values(kinds).flatMap(coerceArray).filter(isString)]
    })
}

export const checkPlatforms = async (
  platforms: Array<[string, Array<string>]>,
  checkUrl: (url: string) => Promise<string | undefined>,
) => {
  const counts = await Promise.all(
    platforms.map(async ([platform, urls]) => {
      const failures: Array<{ url: string; detail: string }> = []

      for (let i = 0; i < urls.length; i++) {
        if (i > 0) {
          await sleep(delayMs)
        }

        const detail = await checkUrl(urls[i])

        if (detail) {
          failures.push({ url: urls[i], detail })
        }
      }

      const icon = failures.length === 0 ? '✓' : '✗'
      console.log(`${icon} ${platform} (${urls.length - failures.length}/${urls.length})`)

      for (const { url, detail } of failures) {
        console.log(`  ✗ ${url} (${detail})`)
      }

      return failures.length
    }),
  )

  await closeBrowser()

  const failed = counts.reduce((sum, count) => sum + count, 0)

  process.exit(failed === 0 ? 0 : 1)
}
