import { isAnyOf } from 'trousse'
import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['are.na', 'www.are.na'] }

// Views of a profile. The profile feed sits at /{username}/feed/rss, so `feed` names no channel.
const profilePaths = [
  'all',
  'blocks',
  'channels',
  'feed',
  'followers',
  'following',
  'groups',
  'index',
  'table',
]

// Article pages under /editorial have no feed of their own, so /editorial names no profile.
const isUsername = (value: string): boolean => {
  return !isAnyOf(value, 'editorial')
}

const isChannel = (value: string): boolean => {
  return !isAnyOf(value, profilePaths)
}

const checks = { username: isUsername, channel: isChannel }

// `/editorial/feed/rss` reads before `/{username}/feed/rss`, so it reads as the editorial feed.
const feeds = feedRows([
  { key: 'editorial', main: 'https://www.are.na/editorial/feed/rss' },
  { key: 'profile', main: 'https://www.are.na/{username}/feed/rss' },
  { key: 'channel', main: 'https://www.are.na/{username}/{channel}/feed/rss' },
])

// A profile view such as `/alice/followers` is no channel, so it reads as the profile row.
const pages = pageRows([
  { key: 'editorial', main: 'https://www.are.na/editorial/{*}' },
  { key: 'channel', main: 'https://www.are.na/{username}/{channel}/{*}' },
  { key: 'profile', main: 'https://www.are.na/{username}/{*}' },
])

export const arena = {
  hosts,
  feeds: defineFeedUrls('arena', feeds, { checks }),
  pages: defineUrls(pages, { checks, isFallThrough: true }),
} satisfies Platform
