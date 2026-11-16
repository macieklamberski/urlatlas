import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

// A site runs on its own domain and is known only by its marker, so its feeds are built here but
// not claimed. The Pages feed of new and updated pages is site-wide, for the home page and content
// pages.
const feeds = definePlatformFeeds([
  { key: 'civicplus:news-flash', main: '{root}/RSSFeed.aspx?ModID=1&CID=All-newsflash.xml' },
  { key: 'civicplus:blog', main: '{root}/RSSFeed.aspx?ModID=51&CID=All-blog.xml' },
  { key: 'civicplus:photo-gallery', main: '{root}/RSSFeed.aspx?ModID=53&CID=All-0' },
  { key: 'civicplus:calendar', main: '{root}/RSSFeed.aspx?ModID=58&CID=All-calendar.xml' },
  { key: 'civicplus:alert-center', main: '{root}/RSSFeed.aspx?ModID=63&CID=All-0' },
  { key: 'civicplus:real-estate', main: '{root}/RSSFeed.aspx?ModID=64&CID=All-0' },
  { key: 'civicplus:agenda-center', main: '{root}/RSSFeed.aspx?ModID=65&CID=All-0' },
  { key: 'civicplus:jobs', main: '{root}/RSSFeed.aspx?ModID=66&CID=All-0&CommunityJobs=False' },
  { key: 'civicplus:media-center', main: '{root}/RSSFeed.aspx?ModID=92&CID=All-civicmedia.xml' },
  { key: 'civicplus:pages', main: '{root}/RSSFeed.aspx?ModID=76&CID=All-0' },
])

export const civicplus = {
  feeds,
} satisfies Platform
