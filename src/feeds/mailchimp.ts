import { hosts } from '../pages/mailchimp.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// A feed on these answers 302 to the same feed on campaign-archive.com.
const feedDomains = [...hosts.tenant, 'campaign-archive1.com', 'campaign-archive2.com']

const feeds = feedRows([{ key: 'archive', main: '{scheme}://{host}/feed?u={userId}&id={listId}' }])

export const mailchimp = defineFeedUrls('mailchimp', feeds, { hosts: { tenant: feedDomains } })
