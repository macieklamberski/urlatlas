import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = {
  exact: ['buttondown.com', 'www.buttondown.com', 'buttondown.email', 'www.buttondown.email'],
}

const pages = urlRows([
  {
    key: 'newsletter',
    main: 'https://buttondown.com/{username}{/tail*}',
    aliases: ['https://buttondown.email/{username}{/tail*}'],
  },
])

export const buttondown = definePageUrls(pages)
