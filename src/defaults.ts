import { acast } from './platforms/acast.js'
import { acomics } from './platforms/acomics.js'
import { aladin } from './platforms/aladin.js'
import { alloforum } from './platforms/alloforum.js'
import { art19 } from './platforms/art19.js'
import { audioboom } from './platforms/audioboom.js'
import { ausha } from './platforms/ausha.js'
import { behance } from './platforms/behance.js'
import { bigCartel } from './platforms/bigCartel.js'
import { bing } from './platforms/bing.js'
import { bitchute } from './platforms/bitchute.js'
import { blogalia } from './platforms/blogalia.js'
import { bloggang } from './platforms/bloggang.js'
import { blogger } from './platforms/blogger.js'
import { bloggo } from './platforms/bloggo.js'
import { blogia } from './platforms/blogia.js'
import { blogspot } from './platforms/blogspot.js'
import { bluesky } from './platforms/bluesky.js'
import { bubblelife } from './platforms/bubblelife.js'
import { buttondown } from './platforms/buttondown.js'
import { buzzsprout } from './platforms/buzzsprout.js'
import { canalblog } from './platforms/canalblog.js'
import { canpan } from './platforms/canpan.js'
import { castopod } from './platforms/castopod.js'
import { castos } from './platforms/castos.js'
import { chambermaster } from './platforms/chambermaster.js'
import { civicplus } from './platforms/civicplus.js'
import { cnblogs } from './platforms/cnblogs.js'
import { colorMeShop } from './platforms/colorMeShop.js'
import { comicfury } from './platforms/comicfury.js'
import { cratesIo } from './platforms/cratesIo.js'
import { csdn } from './platforms/csdn.js'
import { dailymotion } from './platforms/dailymotion.js'
import { deviantart } from './platforms/deviantart.js'
import { diaspora } from './platforms/diaspora.js'
import { drupal } from './platforms/drupal.js'
import { duckWebcomics } from './platforms/duckWebcomics.js'
import { eklablog } from './platforms/eklablog.js'
import { feedburner } from './platforms/feedburner.js'
import { firstory } from './platforms/firstory.js'
import { funkwhale } from './platforms/funkwhale.js'
import { gcsWeb } from './platforms/gcsWeb.js'
import { geoblog } from './platforms/geoblog.js'
import { github } from './platforms/github.js'
import { gnuboard } from './platforms/gnuboard.js'
import { haleyJobs } from './platforms/haleyJobs.js'
import { hashnode } from './platforms/hashnode.js'
import { hatenaAntenna } from './platforms/hatenaAntenna.js'
import { heyWorld } from './platforms/heyWorld.js'
import { homeland } from './platforms/homeland.js'
import { hubzilla } from './platforms/hubzilla.js'
import { internetArchive } from './platforms/internetArchive.js'
import { ivoox } from './platforms/ivoox.js'
import { jellypod } from './platforms/jellypod.js'
import { jimdo } from './platforms/jimdo.js'
import { jira } from './platforms/jira.js'
import { laget } from './platforms/laget.js'
import { learnku } from './platforms/learnku.js'
import { legistar } from './platforms/legistar.js'
import { letterboxd } from './platforms/letterboxd.js'
import { librivox } from './platforms/librivox.js'
import { listed } from './platforms/listed.js'
import { mailArchive } from './platforms/mailArchive.js'
import { mataroa } from './platforms/mataroa.js'
import { mediawiki } from './platforms/mediawiki.js'
import { medium } from './platforms/medium.js'
import { megaphone } from './platforms/megaphone.js'
import { misskey } from './platforms/misskey.js'
import { mobilizon } from './platforms/mobilizon.js'
import { neocities } from './platforms/neocities.js'
import { netcrew } from './platforms/netcrew.js'
import { nethouse } from './platforms/nethouse.js'
import { observable } from './platforms/observable.js'
import { ocnk } from './platforms/ocnk.js'
import { odysee } from './platforms/odysee.js'
import { omnystudio } from './platforms/omnystudio.js'
import { opencartJournal } from './platforms/opencartJournal.js'
import { openstatus } from './platforms/openstatus.js'
import { pagecord } from './platforms/pagecord.js'
import { paragraph } from './platforms/paragraph.js'
import { parsiblog } from './platforms/parsiblog.js'
import { pchome } from './platforms/pchome.js'
import { pinboard } from './platforms/pinboard.js'
import { pinterest } from './platforms/pinterest.js'
import { pixelfed } from './platforms/pixelfed.js'
import { pleroma } from './platforms/pleroma.js'
import { plurk } from './platforms/plurk.js'
import { podbean } from './platforms/podbean.js'
import { podcloud } from './platforms/podcloud.js'
import { podhome } from './platforms/podhome.js'
import { podomatic } from './platforms/podomatic.js'
import { postachio } from './platforms/postachio.js'
import { posthaven } from './platforms/posthaven.js'
import { postype } from './platforms/postype.js'
import { powerpress } from './platforms/powerpress.js'
import { prlog } from './platforms/prlog.js'
import { proboards } from './platforms/proboards.js'
import { producthunt } from './platforms/producthunt.js'
import { publii } from './platforms/publii.js'
import { pukiwiki } from './platforms/pukiwiki.js'
import { rakutenBlog } from './platforms/rakutenBlog.js'
import { redcircle } from './platforms/redcircle.js'
import { reddit } from './platforms/reddit.js'
import { reformal } from './platforms/reformal.js'
import { royalroad } from './platforms/royalroad.js'
import { rssCom } from './platforms/rssCom.js'
import { sakuraBlog } from './platforms/sakuraBlog.js'
import { shaarli } from './platforms/shaarli.js'
import { skycms } from './platforms/skycms.js'
import { soundcloud } from './platforms/soundcloud.js'
import { soundon } from './platforms/soundon.js'
import { steam } from './platforms/steam.js'
import { velog } from './platforms/velog.js'
import { wikidot } from './platforms/wikidot.js'
import { ximalaya } from './platforms/ximalaya.js'
import type { Platform } from './types.js'

export const defaultPlatforms: Array<Platform> = [
  acast,
  acomics,
  aladin,
  alloforum,
  art19,
  audioboom,
  ausha,
  behance,
  bigCartel,
  bing,
  bitchute,
  blogalia,
  bloggang,
  blogger,
  bloggo,
  blogia,
  blogspot,
  bluesky,
  bubblelife,
  buttondown,
  buzzsprout,
  canalblog,
  canpan,
  castopod,
  castos,
  chambermaster,
  civicplus,
  cnblogs,
  colorMeShop,
  comicfury,
  cratesIo,
  csdn,
  dailymotion,
  deviantart,
  diaspora,
  drupal,
  duckWebcomics,
  eklablog,
  feedburner,
  firstory,
  funkwhale,
  gcsWeb,
  geoblog,
  github,
  gnuboard,
  haleyJobs,
  hashnode,
  hatenaAntenna,
  heyWorld,
  homeland,
  hubzilla,
  internetArchive,
  ivoox,
  jellypod,
  jimdo,
  jira,
  laget,
  learnku,
  legistar,
  letterboxd,
  librivox,
  listed,
  mailArchive,
  mataroa,
  mediawiki,
  medium,
  megaphone,
  misskey,
  mobilizon,
  neocities,
  netcrew,
  nethouse,
  observable,
  ocnk,
  odysee,
  omnystudio,
  opencartJournal,
  openstatus,
  pagecord,
  paragraph,
  parsiblog,
  pchome,
  pinboard,
  pinterest,
  pixelfed,
  pleroma,
  plurk,
  podbean,
  podcloud,
  podhome,
  podomatic,
  postachio,
  posthaven,
  postype,
  powerpress,
  prlog,
  proboards,
  producthunt,
  publii,
  pukiwiki,
  rakutenBlog,
  redcircle,
  reddit,
  reformal,
  royalroad,
  rssCom,
  sakuraBlog,
  shaarli,
  skycms,
  soundcloud,
  soundon,
  steam,
  velog,
  wikidot,
  ximalaya,
]
