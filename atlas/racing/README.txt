World circuits · terrain, road geometry and trackside scenery

Map data © OpenStreetMap contributors
https://www.openstreetmap.org/copyright
Data supplied by OpenFreeMap https://openfreemap.org/
Vector schema by OpenMapTiles https://openmaptiles.org/
https://creativecommons.org/licenses/by/4.0/

The adapted OpenStreetMap databases listed below are available under
ODbL 1.0, including the water masks extracted from the land grids.
https://opendatacommons.org/licenses/odbl/1-0/
Map release OpenFreeMap 20261227_080001_pt, zoom 14.
https://tiles.openfreemap.org/planet/20261227_080001_pt/14/{x}/{y}.pbf

Terrain from Mapzen Terrain Tiles via AWS, with SRTM data courtesy
of NASA/NGA and the US Geological Survey. Produced using Copernicus
data and information funded by the European Union, EU-DEM layers.
https://registry.opendata.aws/terrain-tiles/
https://github.com/tilezen/joerd/blob/master/docs/attribution.md
https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png

Italy, Japan, Brazil, Australia, China, Singapore, Canada and the USA
-------------------------------------------------------------------
Circuit centreline data copyright (c) 2019-2025 Tomislav Bacinger, MIT.
https://github.com/bacinger/f1-circuits
https://robertjin.com/spa-license.txt
Adapted by projection, smoothing, resampling and calibration of lengths.
Elevations and track widths are modelled approximations.

Derived contextual databases, including building rectangles, surfaces,
ponds and Monza's disused northern banking
https://robertjin.com/atlas/racing/monza/land.json
https://robertjin.com/atlas/racing/suzuka/land.json
https://robertjin.com/atlas/racing/interlagos/land.json
https://robertjin.com/atlas/racing/mugello/land.json
https://robertjin.com/atlas/racing/melbourne/land.json
https://robertjin.com/atlas/racing/shanghai-gp/land.json
https://robertjin.com/atlas/racing/singapore/land.json
https://robertjin.com/atlas/racing/montreal/land.json
https://robertjin.com/atlas/racing/miami/land.json
https://robertjin.com/atlas/racing/las-vegas/land.json
https://robertjin.com/atlas/racing/pack-gp-settings.py.txt
https://robertjin.com/atlas/racing/regions.json

Coordinates in land.json are metres east and south of the geographic
centre of each source circuit's bounding box. Each blocks record gives
east, south, width, depth, yaw in centiradians and estimated height in m.
The cover field is a 512-square grid, 8 m per pixel. Decode base64 and
take each high nibble as class, low nibble plus one as repetition count.
Scan from NW to SE in rows. Classes from 0 are background, trees, grass,
sand, fields, tracks, roads, water and buildings. This simulation adapts
the local context and uses authored architecture and landscape details.

Albert Park, Shanghai, Marina Bay, Montréal, Miami and Las Vegas use
the same land format. Their shoreline masks select class 7. Their circuit
IDs in f1-circuits are au-1953, cn-2004, sg-2008, ca-1978, us-2022 and
us-2023 respectively. The geometry is reoriented for driving, with
modelled timing lines, vertical profiles and architectural details.

Germany
-------
Nürburgring Nordschleife, 20,832 m from T13. OpenStreetMap x8506–8510,
y5529–5532. Terrain at zoom 12, x2126–2127, y1382–1383.
T13 timing stripe position checked against © GeoBasis-DE / LVermGeoRP
2026, dl-de/by-2-0, www.lvermgeo.rlp.de, Daten bearbeitet.
https://www.govdata.de/dl-de/by-2-0

https://robertjin.com/atlas/racing/nordschleife/road.json
https://robertjin.com/atlas/racing/nordschleife/route.json
https://robertjin.com/atlas/racing/nordschleife/sections.json
https://robertjin.com/atlas/racing/nordschleife/nordschleifeData.js.txt
https://robertjin.com/atlas/racing/nordschleife/nordschleifeWoods.js.txt
https://robertjin.com/atlas/racing/nordschleife/nordschleife.py.txt

France
------
Circuit de la Sarthe road alignment and elevations adapted from
© IGN France, BD ORTHO®, BD TOPO® and RGE ALTI®, retrieved
29 December 2026 via Géoplateforme, Licence Ouverte 2.0 (Etalab).
Col de Turini © IGN, BD TOPO® (tronçons de route et bâtiments) et
RGE ALTI® via Géoplateforme, extraction du 29/12/2026, Licence Ouverte
2.0. Tracés, relief et implantation des bâtiments adaptés.
https://www.etalab.gouv.fr/licence-ouverte-open-licence/

https://robertjin.com/atlas/racing/le-mans/route.json
https://robertjin.com/atlas/racing/turini/route.json
Each route.json lists WGS84 longitude, latitude and approximate elevation
in metres in driving order. Loops close from the last sample to the first.
The rally uses an open 14.80 km nominal stage with separate approach
and run-out sections. Timing gate locations and relief are approximations.
