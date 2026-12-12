"""Deploy-dan sonra yeni və ya lastmod-u dəyişən URL-ləri IndexNow-a göndərir (Bing, Yandex və s.).
İstifadə: python3 scripts/indexnow.py <köhnə_sitemap.xml> <yeni_sitemap.xml>
"""
import glob, json, os, re, sys, urllib.request

HOST = 'netramarketing.az'

def parse(path):
    try:
        xml = open(path, encoding='utf-8').read()
    except OSError:
        return {}
    return dict(re.findall(r'<loc>(.*?)</loc>\s*<lastmod>(.*?)</lastmod>', xml))

old, new = parse(sys.argv[1]), parse(sys.argv[2])
changed = [u for u, lm in new.items() if old.get(u) != lm]
if not changed:
    print('IndexNow: dəyişən URL yoxdur')
    sys.exit(0)

keyfile = next(f for f in glob.glob('public/*.txt') if re.fullmatch(r'public/[0-9a-f]{32}\.txt', f))
key = os.path.basename(keyfile)[:-4]
body = json.dumps({
    'host': HOST,
    'key': key,
    'keyLocation': f'https://{HOST}/{key}.txt',
    'urlList': changed[:10000],
}).encode()
req = urllib.request.Request('https://api.indexnow.org/indexnow', data=body,
                             headers={'Content-Type': 'application/json; charset=utf-8'})
try:
    with urllib.request.urlopen(req, timeout=30) as r:
        print(f'IndexNow: {len(changed)} URL göndərildi, HTTP {r.status}')
except urllib.error.HTTPError as e:
    print(f'::warning::IndexNow HTTP {e.code}: {e.read()[:300]!r}')
except Exception as e:  # deploy-u sındırmasın
    print(f'::warning::IndexNow xətası: {e}')
