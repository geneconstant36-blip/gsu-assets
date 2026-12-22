# Rebuilds sitemap.xml for read.globalsovereignuniversity.org from every public HTML page.
# Skips pages marked noindex. lastmod = date of the page's last git commit.
import glob, os, re, subprocess
B = 'https://read.globalsovereignuniversity.org/'
rows = []
for f in sorted(glob.glob('*.html')):
    s = open(f, encoding='utf-8', errors='ignore').read(6000).lower()
    if re.search(r'<meta[^>]+name=["\']robots["\'][^>]+noindex', s) or f in ('404.html',):
        continue
    if 'http-equiv="refresh"' in s:  # forwarding pages are never listed (Rampify spec 7ec9a039)
        continue
    d = subprocess.run(['git', 'log', '-1', '--format=%cs', '--', f], capture_output=True, text=True).stdout.strip() or '2026-08-01'
    loc = B if f == 'index.html' else B + f
    rows.append('  <url><loc>%s</loc><lastmod>%s</lastmod></url>' % (loc, d))
open('sitemap.xml', 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + '\n'.join(rows) + '\n</urlset>\n')
print(len(rows), 'pages in sitemap')
