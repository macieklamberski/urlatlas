import { parseUrl } from 'trousse'
import { defineFeedUrls, withFeedBuildHooks } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/nordicNewsrooms.js'

// Another language holds other releases. `/pressroom/latest` redirects to the feed, but the
// redirect is cached without its query and can name another publisher.
const feeds = feedRows([
  {
    key: 'publisher-releases',
    main: '{scheme}://{host}/rss/releases/latest?publisherId={publisherId}{&lang}',
    aliases: ['{scheme}://{host}/pressroom/latest?publisherId={publisherId}{&lang}'],
  },
  { key: 'releases', main: '{scheme}://{host}/rss/releases/latest{?lang}' },
  {
    key: 'publisher-announcements',
    main: '{scheme}://{host}/rss/announcements/latest?publisherId={publisherId}{&lang}',
  },
  { key: 'announcements', main: '{scheme}://{host}/rss/announcements/latest{?lang}' },
])

const siteLanguages: Record<string, string> = {
  'www.sttinfo.fi': 'fi',
  'kommunikasjon.ntb.no': 'no',
  'via.ritzau.dk': 'da',
  'via.tt.se': 'sv',
}

// The feed in the site's own language is the one with no language named. The bare host of STT Info
// redirects to the `www.` one.
const writeMainSpelling = (url: string): string => {
  const mainUrl = url.replace('://sttinfo.fi/', '://www.sttinfo.fi/')
  const parsedUrl = parseUrl(mainUrl)

  if (!parsedUrl || parsedUrl.searchParams.get('lang') !== siteLanguages[parsedUrl.hostname]) {
    return mainUrl
  }

  parsedUrl.searchParams.delete('lang')

  return parsedUrl.href
}

export const nordicNewsrooms = withFeedBuildHooks(
  defineFeedUrls('nordic-newsrooms', feeds, {
    hosts,
    defaults: { host: 'www.sttinfo.fi' },
    lenient: { trailingSlash: true },
    isQueryKept: false,
  }),
  { url: writeMainSpelling },
)
