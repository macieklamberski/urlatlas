import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// `www.bgm.tv` answers a redirect to the same page on the apex.
export const hosts = { exact: ['bgm.tv', 'www.bgm.tv', 'bangumi.tv', 'chii.in'] }

// A user's feeds read as the user.
const pages = urlRows([
  {
    key: 'user',
    main: '{scheme}://{host}/user/{username}{/tail*}',
    aliases: [
      '{scheme}://{host}/feed/user/{username}/interests',
      '{scheme}://{host}/feed/user/{username}/timeline',
    ],
  },
  { key: 'home', main: '{scheme}://{host}{/tail*}' },
])

export const bangumi = definePageUrls(pages, { hosts, lenient: { textCase: true } })
