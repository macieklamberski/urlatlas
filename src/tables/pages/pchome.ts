import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex, wordRegex } from '../../utils/urls.js'

export const hosts = { exact: ['mypaper.pchome.com.tw', 'mypaper.m.pchome.com.tw'] }

// A username is letters, digits and underscores, so a root file as oops.htm is no paper.
export const checks = { username: wordRegex, category: digitsRegex }

const pages = urlRows([
  { key: 'category', main: '{scheme}://{host}/{username}/category/{category}{/tail*}' },
  { key: 'paper', main: '{scheme}://{host}/{username}{/tail*}' },
])

export const pchome = definePageUrls(pages, { hosts, checks, lenient: { textCase: true } })
