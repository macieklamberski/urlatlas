import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// lore.kernel.org answers a page request from a browser user agent with an Anubis challenge, and
// from curl with 403, while its feeds still answer.
export const hosts = { exact: ['lore.kernel.org'] }

// A file at the root, such as the list of inboxes, is no inbox.
const fileRegex = /^.*\.(?:html?|txt|json|xml|ico)$/i

// Every Message-ID carries an `@`, and no route segment of an inbox does.
const messageIdRegex = /^.*@[\s\S]*$/

const isInbox = (value: string): boolean => {
  return !fileRegex.test(value)
}

const checks = { inbox: isInbox, base: isInbox, messageId: messageIdRegex }

// An inbox on lore.kernel.org is its first segment. Elsewhere an inbox can sit at any depth, and
// the caller passes its path as the folder. Every page links the inbox's help page, which names
// that folder. A search names its terms in `q`. An inbox's root ends in a slash,
// and the spelling without it redirects there, so a build writes the slash.
const pages = urlRows([
  { key: 'message', main: '{scheme}://lore.kernel.org/{inbox}/{messageId}{/tail*}' },
  { key: 'inbox', main: '{scheme}://lore.kernel.org/{inbox}/{?q}' },
  { key: 'inbox', main: '{scheme}://lore.kernel.org/{inbox}{/tail*}' },
  { key: 'help', main: '{scheme}://{host}{/base*}/_/text/help{/tail*}' },
  { key: 'message', main: '{scheme}://{host}{/base*}/{messageId}{/tail*}' },
  { key: 'inbox', main: '{scheme}://{host}{/base*}/{?q}' },
  { key: 'inbox', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const publicInbox = definePageUrls(pages, { checks, lenient: { textCase: true } })
