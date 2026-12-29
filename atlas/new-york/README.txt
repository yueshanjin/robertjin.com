New York · world map and simulation

Map data © OpenStreetMap contributors
https://www.openstreetmap.org/copyright

Data from OpenFreeMap, https://openfreemap.org/
Vector schema by OpenMapTiles, https://openmaptiles.org/
OpenMapTiles attribution licence, https://creativecommons.org/licenses/by/4.0/

Derived map database released under the Open Database License (ODbL) 1.0
https://opendatacommons.org/licenses/odbl/1-0/

The 56 downloadable .bin files in this directory contain the transformed
street, park and building data. Grid columns 0 to 6 run west to east and
rows 0 to 7 run north to south. Example file
https://robertjin.com/atlas/new-york/3-3.bin

Each file uses zlib compression and little-endian integers. The uint32
part count is followed by 1024 × 1024 one-byte land-use indices, then
the records. Each record contains four uint16 values (ring size, lower
height and upper height in decimetres, and seed) followed by signed int16
x, y pairs in 4096ths of a tile. See the complete conversion procedure
and the shoreline and terrain samples at
https://robertjin.com/atlas/new-york/pack.py.txt
https://robertjin.com/atlas/new-york/shore.txt

Input tiles are OpenFreeMap 20261227_080001_pt at zoom 14, columns
4821–4827, rows 6154–6161. Edits include a local metric projection,
a shaped outer coast, land-use rasterisation, simplification of exterior
rings, estimated missing heights and exclusions for hand-built features.

Terrain from Mapzen Terrain Tiles on AWS
https://registry.opendata.aws/terrain-tiles/
United States 3DEP (formerly NED) and global GMTED2010 and SRTM
terrain data courtesy of the U.S. Geological Survey.
https://github.com/tilezen/joerd/blob/master/docs/attribution.md
The game smooths and rescales elevations for the island.
