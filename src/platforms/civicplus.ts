import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

// A site runs on its own domain and is known only by its marker, so its feeds are built here but
// not claimed. The Pages feed of new and updated pages is site-wide, for the home page and content
// pages.
const feeds = definePlatformFeeds([
  { key: 'civicplus:news-flash', template: '{root}/RSSFeed.aspx?ModID=1&CID=All-newsflash.xml' },
  { key: 'civicplus:blog', template: '{root}/RSSFeed.aspx?ModID=51&CID=All-blog.xml' },
  { key: 'civicplus:photo-gallery', template: '{root}/RSSFeed.aspx?ModID=53&CID=All-0' },
  { key: 'civicplus:calendar', template: '{root}/RSSFeed.aspx?ModID=58&CID=All-calendar.xml' },
  { key: 'civicplus:alert-center', template: '{root}/RSSFeed.aspx?ModID=63&CID=All-0' },
  { key: 'civicplus:real-estate', template: '{root}/RSSFeed.aspx?ModID=64&CID=All-0' },
  { key: 'civicplus:agenda-center', template: '{root}/RSSFeed.aspx?ModID=65&CID=All-0' },
  {
    key: 'civicplus:jobs',
    template: '{root}/RSSFeed.aspx?ModID=66&CID=All-0&CommunityJobs=False',
  },
  {
    key: 'civicplus:media-center',
    template: '{root}/RSSFeed.aspx?ModID=92&CID=All-civicmedia.xml',
  },
  { key: 'civicplus:pages', template: '{root}/RSSFeed.aspx?ModID=76&CID=All-0' },
])

export const civicplus = {
  feeds,
} satisfies Platform
