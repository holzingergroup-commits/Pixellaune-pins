# Sonnenauf-/-untergang Kassel 1.12.2026-15.2.2027 (astral 3, NOAA-Algorithmus) -> sun.json
# Format: [Datum, Aufgang in Min. nach Mitternacht, Untergang in Min.] Europe/Berlin
import json, datetime as dt
from zoneinfo import ZoneInfo
from astral import LocationInfo
from astral.sun import sun
tz = ZoneInfo("Europe/Berlin")
loc = LocationInfo("Kassel", "DE", "Europe/Berlin", 51.3127, 9.4797)
d, out = dt.date(2026, 12, 1), []
while d <= dt.date(2027, 2, 15):
    s = sun(loc.observer, date=d, tzinfo=tz)
    m = lambda t: t.hour * 60 + t.minute + t.second / 60
    out.append([d.isoformat(), m(s["sunrise"]), m(s["sunset"])])
    d += dt.timedelta(days=1)
json.dump(out, open("sun.json", "w"))
