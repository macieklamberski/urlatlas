import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = {
  exact: ['buttondown.com', 'www.buttondown.com', 'buttondown.email', 'www.buttondown.email'],
}

const pages = urlRows([
  {
    key: 'newsletter',
    main: '{scheme}://buttondown.com/{username}{/tail*}',
    aliases: ['{scheme}://buttondown.email/{username}{/tail*}'],
  },
])

export const buttondown = definePageUrls(pages)
