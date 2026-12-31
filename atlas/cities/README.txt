Nine metropolitan surveys · flight and racing world
Beijing, Chengdu, Seoul, Tokyo, Chicago, Pittsburgh, San Francisco, Los Angeles and San Juan

Map data © OpenStreetMap contributors
https://www.openstreetmap.org/copyright
Data from OpenFreeMap, https://openfreemap.org/
Vector schema by OpenMapTiles, https://openmaptiles.org/
https://creativecommons.org/licenses/by/4.0/

The downloadable derived street and building databases in these nine
directories are released under the Open Database License (ODbL) 1.0.
https://opendatacommons.org/licenses/odbl/1-0/

Terrain from Mapzen Terrain Tiles on AWS
https://registry.opendata.aws/terrain-tiles/
Global SRTM and GMTED2010 elevation data courtesy of the U.S. Geological
Survey. https://github.com/tilezen/joerd/blob/master/docs/attribution.md

Land cover © ESA WorldCover project 2021 / Contains modified Copernicus
Sentinel data (2021) processed by ESA WorldCover consortium.
https://esa-worldcover.org/en/data-access
https://creativecommons.org/licenses/by/4.0/
We cropped and resampled the 10 m v200 categorical raster to mask vegetation,
smooth radar artefacts in urban areas and identify gaps in built-up blocks.
The mapped features, approximate heights, procedural neighbourhoods, outer
coasts and hand-built landmarks are adapted for this simulation.

New York data and credits
https://robertjin.com/atlas/new-york/README.txt


Source and conversion
https://robertjin.com/atlas/cities/pack.py.txt
https://robertjin.com/atlas/cities/cover.py.txt
https://robertjin.com/atlas/cities/regions.json

OpenFreeMap 20261227_080001_pt at zoom 14. Ranges are inclusive.
City            Columns      Rows         Size      WorldCover  Datum (m)
chicago         4201–4206    6086–6092    6 × 7     N39W090     176
pittsburgh      4548–4554    6173–6178    7 × 6     N39W081     216
beijing         13487–13494  6205–6211    8 × 7     N39E114     34
chengdu         12925–12932  6720–6727    8 × 8     N30E102     485
seoul           13968–13976  6343–6349    9 × 7     N36E126     7
tokyo           14547–14555  6448–6455    9 × 8     N33E138     1
san-francisco   2616–2623    6328–6335    8 × 8     N36W123     0
los-angeles     2797–2811    6536–6545    15 × 10   N33W120     0
san-juan        5181–5186    7335–7339    6 × 5     N18W069     0

In each city directory, columns are zero-based from west to east and rows
run north to south. Download COL-ROW.bin for each cell. For example
https://robertjin.com/atlas/cities/seoul/3-3.bin
shore.json contains the grid definition, run lengths starting with water,
and base64 terrain samples with metre elevations above a local datum after urban filtering,
encoded as 9 times the square root. The datum is supplied in sites.json. sites.json lists exclusions in lon, lat, radius in metres,
plus views. counts.json distinguishes retained map parts from synthetic
context buildings. The counts are building parts, including roof structures.

Each .bin uses zlib compression and little-endian integers. A uint32
building count precedes a 1024 × 1024 one-byte land-use mask. Each part
has four uint16 fields (ring size, lower and upper elevations above ground
in decimetres, material seed), then signed int16 x, y pairs in 4096ths of
a tile. Then follow road centrelines, each with a uint16 vertex count,
uint16 nominal width in metres and signed int16 vertices in the same
coordinates. The last uint32 gives the length of the road section in bytes.

For the input directory use CITY/X-Y.pbf with original gzip encoding
from https://tiles.openfreemap.org/planet/20261227_080001_pt/14/X/Y.pbf
and terrain/X-Y.png with parent indices at zoom 12 from
https://s3.amazonaws.com/elevation-tiles-prod/terrarium/12/X/Y.png
Place cover.py.txt alongside regions.json above the data/ directory.
Run it with Python 3 and Rasterio, Pillow and NumPy installed. Copy each
CITY/sites.json to scripts/CITY-sites.json and run the conversion script
with data followed by one or more city directory names as arguments. Install Shapely 2 and mapbox-vector-tile first.

Example after saving pack.py.txt as scripts/pack-deltas.py
python3 scripts/pack-deltas.py data tokyo seoul
