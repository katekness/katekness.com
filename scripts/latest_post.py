"""Write the newest Substack post's title and link to links/latest-post.json."""
import json, urllib.request, xml.etree.ElementTree as ET

FEED = "https://katekness.substack.com/feed"
OUT = "links/latest-post.json"

req = urllib.request.Request(FEED, headers={"User-Agent": "katekness.com links page"})
root = ET.fromstring(urllib.request.urlopen(req, timeout=30).read())
item = root.find("./channel/item")
data = {"title": item.findtext("title").strip(), "url": item.findtext("link").strip()}

try:
    old = json.load(open(OUT))
except Exception:
    old = None
if old != data:
    json.dump(data, open(OUT, "w"), ensure_ascii=False, indent=2)
    print("Updated:", data["title"])
else:
    print("No change")
