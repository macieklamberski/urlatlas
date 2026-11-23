import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A site runs on its own domain and is known only by its marker, so its feeds are built here but
// not claimed. The Pages feed of new and updated pages is site-wide, for the home page and content
// pages.
const feeds = feedRows([
  { key: 'news-flash', main: '{root}/RSSFeed.aspx?ModID=1&CID=All-newsflash.xml' },
  { key: 'blog', main: '{root}/RSSFeed.aspx?ModID=51&CID=All-blog.xml' },
  { key: 'photo-gallery', main: '{root}/RSSFeed.aspx?ModID=53&CID=All-0' },
  { key: 'calendar', main: '{root}/RSSFeed.aspx?ModID=58&CID=All-calendar.xml' },
  { key: 'alert-center', main: '{root}/RSSFeed.aspx?ModID=63&CID=All-0' },
  { key: 'real-estate', main: '{root}/RSSFeed.aspx?ModID=64&CID=All-0' },
  { key: 'agenda-center', main: '{root}/RSSFeed.aspx?ModID=65&CID=All-0' },
  { key: 'jobs', main: '{root}/RSSFeed.aspx?ModID=66&CID=All-0&CommunityJobs=False' },
  { key: 'media-center', main: '{root}/RSSFeed.aspx?ModID=92&CID=All-civicmedia.xml' },
  { key: 'pages', main: '{root}/RSSFeed.aspx?ModID=76&CID=All-0' },
])

const pages = pageRows([])

export const civicplus = {
  feeds: defineFeedUrls('civicplus', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
