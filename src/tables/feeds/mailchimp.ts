import { defineFeedUrls, withFeedBuildHooks } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/mailchimp.js'

const feedHosts = {
  tenant: [...hosts.tenant, 'campaign-archive1.com', 'campaign-archive2.com'],
}

const feeds = feedRows([{ key: 'archive', main: '{scheme}://{host}/feed?u={userId}&id={listId}' }])

// A link in an email adds the subscriber's id as `e`, so a main URL keeps only `u` and `id`.
const table = defineFeedUrls('mailchimp', feeds, {
  hosts: feedHosts,
  isQueryKept: false,
})

const numberedDomainRegex = /^(https?:\/\/[^/]+\.campaign-archive)[12](?=\.com[:/])/i

// A feed on a numbered domain answers 302 to the same feed on campaign-archive.com.
const respellNumberedDomain = (url: string): string => {
  return url.replace(numberedDomainRegex, '$1')
}

export const mailchimp = withFeedBuildHooks(table, { url: respellNumberedDomain })
