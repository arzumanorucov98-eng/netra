"""mcp-gsc (mcp-search-console) alətlərini birbaşa çağıraraq Search Console hesabatı çıxarır. Yalnız oxuyur."""
import asyncio
import gsc_server as g

SITE = "https://netramarketing.az/"
KEY_URLS = ",".join(SITE + p for p in [
    "", "smm-xidmeti", "paketler", "haqqimizda", "real-is-numuneleri", "arzuman-orucov",
    "blog/reklam-verirem-niye-musteri-gelmir", "blog/targeting-nedir", "blog/seo-xidmeti-qiymeti",
    "xidmetlerimiz/seo-geo-xidmeti",
])

def fn(name):
    f = getattr(g, name, None)
    return getattr(f, "fn", f)

async def run(name, **kw):
    if not hasattr(g, name):
        return
    print(f"\n===== {name} {kw if kw else ''}")
    try:
        r = await fn(name)(**kw)
        print(r if isinstance(r, str) else getattr(r, "content", r))
    except Exception as e:
        print("ERROR:", type(e).__name__, str(e)[:500])

async def main():
    await run("list_properties")
    await run("get_performance_overview", site_url=SITE, days=28)
    await run("get_search_analytics", site_url=SITE, days=90, dimensions="query", row_limit=60)
    await run("get_search_analytics", site_url=SITE, days=90, dimensions="page", row_limit=40)
    await run("get_ai_performance", site_url=SITE)
    await run("check_indexing_issues", site_url=SITE, urls=KEY_URLS)
    await run("list_sitemaps_enhanced", site_url=SITE)

asyncio.run(main())
