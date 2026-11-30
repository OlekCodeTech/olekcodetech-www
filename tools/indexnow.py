"""Zgłasza adresy z sitemapy do IndexNow (Bing, a przez niego m.in. wyszukiwanie w ChatGPT i Copilot).

Uruchomienie po wdrożeniu:  python tools/indexnow.py            (wszystkie adresy z sitemapy)
                            python tools/indexnow.py /kontakt/   (wybrane ścieżki)
Klucz jest publiczny: plik public/<klucz>.txt potwierdza, że zgłoszenie pochodzi od właściciela strony.
"""
import json, re, sys, urllib.request

HOST = "olekcodetech.pl"
KEY = "3a7078ccd40950295b06c9bd6495c344"
BASE = f"https://{HOST}"

paths = sys.argv[1:]
if paths:
    urls = [BASE + p for p in paths]
else:
    xml = urllib.request.urlopen(BASE + "/sitemap.xml", timeout=30).read().decode()
    urls = re.findall(r"<loc>(.*?)</loc>", xml)
body = json.dumps({"host": HOST, "key": KEY, "keyLocation": f"{BASE}/{KEY}.txt", "urlList": urls}).encode()
req = urllib.request.Request("https://api.indexnow.org/indexnow", data=body, headers={"Content-Type": "application/json; charset=utf-8"})
try:
    r = urllib.request.urlopen(req, timeout=30)
    print("IndexNow:", r.status, "adresów:", len(urls))
except urllib.error.HTTPError as e:
    print("IndexNow błąd:", e.code, e.read().decode()[:300])
