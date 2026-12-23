import { hosts } from '../pages/mailchimp.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feedHosts = {
  tenant: [...hosts.tenant, 'campaign-archive1.com', 'campaign-archive2.com'],
}

const feeds = feedRows([
  {
    key: 'archive',
    main: '{scheme}://{server}.campaign-archive.com/feed?u={userId}&id={listId}',
    aliases: [
      // A feed on a numbered domain answers 302 to the same feed on campaign-archive.com.
      '{scheme}://{server}.campaign-archive1.com/feed?u={userId}&id={listId}',
      '{scheme}://{server}.campaign-archive2.com/feed?u={userId}&id={listId}',
      '{scheme}://{host}/feed?u={userId}&id={listId}',
    ],
  },
])

// A link in an email adds the subscriber's id as `e`, so a main URL keeps only `u` and `id`.
export const mailchimp = defineFeedUrls('mailchimp', feeds, {
  hosts: feedHosts,
  isQueryKept: false,
})
