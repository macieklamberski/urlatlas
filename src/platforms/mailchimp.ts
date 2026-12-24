import { mailchimp as feeds } from '../tables/feeds/mailchimp.js'
import { hosts, mailchimp as pages } from '../tables/pages/mailchimp.js'
import { definePlatform } from '../utils/platforms.js'

export const mailchimp = definePlatform({
  hosts,
  feeds,
  pages,
})
