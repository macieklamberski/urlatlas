import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// lore.kernel.org answers a page request from a browser user agent with an Anubis challenge, and
// from curl with 403, while its feeds still answer.
const hosts = { exact: ['lore.kernel.org'] }

// A file at the root, such as the list of inboxes, is no inbox.
const fileRegex = /^.*\.(?:html?|txt|json|xml|ico)$/i

// Every Message-ID carries an `@`, and no route segment of an inbox does.
const messageIdRegex = /^.*@.*$/

const isInbox = (value: string): boolean => {
  return !fileRegex.test(value)
}

const checks = { inbox: isInbox, base: isInbox, messageId: messageIdRegex }

const feeds = feedRows([
  { key: 'messages', main: 'https://lore.kernel.org/{inbox}/new.atom' },
  { key: 'thread', main: 'https://lore.kernel.org/{inbox}/{messageId}/t.atom' },
  // An inbox can sit at any depth below its host, so its feeds are built with the inbox path as
  // the folder. A self-hosted inbox has nothing in its URL that names the software, so these are
  // not claimed.
  { key: 'messages', main: '{scheme}://{host}{/base*}/new.atom', isBuildOnly: true },
  { key: 'thread', main: '{scheme}://{host}{/base*}/{messageId}/t.atom', isBuildOnly: true },
])

// An inbox on lore.kernel.org is its first segment. Elsewhere an inbox can sit at any depth, and
// the caller passes its path as the folder. Every page links the inbox's help page, which names
// that folder.
const pages = pageRows([
  { key: 'message', main: 'https://lore.kernel.org/{inbox}/{messageId}{/tail*}' },
  { key: 'inbox', main: 'https://lore.kernel.org/{inbox}{/tail*}' },
  { key: 'help', main: '{scheme}://{host}{/base*}/_/text/help{/tail*}' },
  { key: 'message', main: '{scheme}://{host}{/base*}/{messageId}{/tail*}' },
  { key: 'inbox', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const publicInboxFeeds = defineFeedUrls('public-inbox', feeds)

export const publicInboxPages = definePageUrls(pages, { checks })

export const publicInbox = definePlatform({
  hosts,
  feeds: publicInboxFeeds,
  pages: publicInboxPages,
})
