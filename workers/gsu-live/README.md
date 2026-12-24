# GSU Live

One small Cloudflare Worker for Global Sovereign University. It does four jobs:

1. **The Long Rope**: a room where two learners on two devices pull one rope. A room has a four-letter code. No names, no chat, nothing saved. An empty room closes itself.
2. **The Bell**: a reminder on the day and hour a learner picks. It keeps only the browser's push address, the hour, the days and the time zone. Turning the bell off deletes them.
3. **The Micro Tally**: counts what happened on a page, never who did it.
4. **IndexNow**: every ten minutes, tells the search engines which reading-site pages are new or changed, by the dates in sitemap.xml.

It makes its own keys the first time it runs. There is nothing to set up after "Deploy".
