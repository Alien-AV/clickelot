# Clickelot

[Clickelot](https://clickelot.com/) is a free Windows autoclicker. Hold Ctrl + Shift + Win and left-click to start or stop. With those keys held, scroll to change the speed. Press Esc to stop immediately.

[Get Clickelot from the Microsoft Store](https://apps.microsoft.com/detail/9N778736BN0N) · [Download the portable .exe](https://github.com/Alien-AV/clickelot/releases/latest/download/Clickelot.exe) · [Watch the demo](https://clickelot.com/#demo)

## Download counts

Share a link such as `https://clickelot.com/?src=cookieclicker` to identify a campaign. Use a public label of up to 24 lowercase letters, digits or hyphens, starting with a letter. Without a label the site groups clicks by referring platform when available. The Store receives the campaign ID `website_<source>`.

Cloudflare Pages runs the counter at `/events/download`. The production project binds `DOWNLOADS` to the D1 database `clickelot-downloads`, initialized with [schema.sql](schema.sql). In D1 Studio, open `clicks` for daily UTC totals. Counts include repeat clicks and can miss blocked beacons.

Deploy from the repository root with `wrangler pages deploy site --project-name clickelot --branch main` so Wrangler includes the Pages Function.
