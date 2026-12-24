import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { tenant: ['omeka.net'] }

// WordPress plugins can ship Omeka's `views/public/` path under `/wp-content/plugins/`, so no
// install sits under that folder.
const isInstallFolder = (base: string): boolean => {
  return !base.split('/').includes('wp-content')
}

export const checks = { id: digitsRegex, base: isInstallFolder }

// Omeka serves plugin views and its own core files from under the install root, as
// `/biblioteca/plugins/ExhibitBuilder/views/public/css/exhibits.css`, so an asset link names the
// root. The core `application/views/scripts/` path is any Zend Framework 1 layout, so only Omeka's
// own files under it count. A browse query keeps no paging, search button or output, as Omeka's
// feed links drop them.
const pages = urlRows([
  { key: 'asset', main: '{scheme}://{host}{/base*}/plugins/{plugin}/views/public{/tail*}' },
  { key: 'asset', main: '{scheme}://{host}{/base*}/plugins/{plugin}/views/shared{/tail*}' },
  { key: 'asset', main: '{scheme}://{host}{/base*}/application/views/scripts/css/public.css' },
  { key: 'asset', main: '{scheme}://{host}{/base*}/application/views/scripts/css/iconfonts.css' },
  {
    key: 'asset',
    main: '{scheme}://{host}{/base*}/application/views/scripts/javascripts/globals.js',
  },
  {
    key: 'item',
    main: '{scheme}://{host}{/base*}/items/show/{id}',
    aliases: ['{scheme}://{host}{/base*}/exhibits/show/{exhibit}/item/{id}'],
    lenient: { trailingSlash: true },
  },
  {
    key: 'tag',
    main: '{scheme}://{host}{/base*}/items/browse/tag/{tag}',
    lenient: { trailingSlash: true },
  },
  {
    key: 'browse',
    main: '{scheme}://{host}{/base*}/items/browse{?page,submit_search,output,query*}',
    aliases: ['{scheme}://{host}{/base*}/items{?page,submit_search,output,query*}'],
    lenient: { trailingSlash: true },
  },
  { key: 'page', main: '{scheme}://{host}{/base*}{/tail*}' },
])

// The search form of Omeka's browse page, with its numbered advanced fields.
const queryParamsRegex =
  /^(?:search|advanced\[[\d-]+\]\[(?:joiner|element_id|type|terms)\]|range|collection|subcollections|type|user|tags?|public|featured|exhibit|sort_field|sort_dir|page|submit_search|output)$/i

export const omeka = definePageUrls(pages, {
  hosts,
  checks,
  queryParams: queryParamsRegex,
  lenient: { textCase: true, tenantWww: true },
})
