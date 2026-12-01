import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A site runs on its own domain and is known only by its marker, so its feeds are built here but
// not claimed. The Pages feed of new and updated pages is site-wide, for the home page and content
// pages.
const feeds = feedRows([
  { key: 'news-flash', main: '{scheme}://{host}/RSSFeed.aspx?ModID=1&CID=All-newsflash.xml' },
  { key: 'blog', main: '{scheme}://{host}/RSSFeed.aspx?ModID=51&CID=All-blog.xml' },
  { key: 'photo-gallery', main: '{scheme}://{host}/RSSFeed.aspx?ModID=53&CID=All-0' },
  { key: 'calendar', main: '{scheme}://{host}/RSSFeed.aspx?ModID=58&CID=All-calendar.xml' },
  { key: 'alert-center', main: '{scheme}://{host}/RSSFeed.aspx?ModID=63&CID=All-0' },
  { key: 'real-estate', main: '{scheme}://{host}/RSSFeed.aspx?ModID=64&CID=All-0' },
  { key: 'agenda-center', main: '{scheme}://{host}/RSSFeed.aspx?ModID=65&CID=All-0' },
  { key: 'jobs', main: '{scheme}://{host}/RSSFeed.aspx?ModID=66&CID=All-0&CommunityJobs=False' },
  { key: 'media-center', main: '{scheme}://{host}/RSSFeed.aspx?ModID=92&CID=All-civicmedia.xml' },
  { key: 'pages', main: '{scheme}://{host}/RSSFeed.aspx?ModID=76&CID=All-0' },
])

// Every site loads its layout scripts from this folder.
const pages = pageRows([{ key: 'asset', main: '{scheme}://{host}/Areas/Layout/Assets{/tail*}' }])

export const civicplusFeeds = defineFeedUrls('civicplus', feeds)

export const civicplusPages = definePageUrls(pages)

export const civicplus = definePlatform({
  feeds: civicplusFeeds,
  pages: civicplusPages,
})
