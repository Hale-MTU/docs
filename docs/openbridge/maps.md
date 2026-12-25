# Maps for OpenVitals

OpenVitals draws your routes on offline maps and corrects their altitude with elevation tiles, but it has no internet access, so it cannot download either. OpenBridge downloads them on the phone and hands them to OpenVitals.

## Download a map

1. In OpenVitals, go to Settings, Activities, Offline maps, and tap **Download with OpenBridge**. Or, in OpenBridge, tap **Offline maps** on the first screen.
2. Pick a region: a continent, then a country or a part of one. Large countries are also split into states or regions. In a long list, type a name in **Find a region**. Back goes up one folder.
3. OpenBridge shows the map's size, the day it was made, and how many elevation tiles the region covers. Leave **Elevation tiles** on to get them with the map. A region of more than 400 tiles gets none: pick a smaller one.
4. Tap **Download**. The download runs in the background with a notification, and picks up where it stopped if the connection drops.
5. Tap **Send to OpenVitals** on the region's card, then **Import** in the dialog OpenVitals shows.

The mirror sends about 3 MB a second, however fast your connection is, so a whole country takes a while: Spain, with its elevation tiles, takes about nine minutes. OpenBridge says how long a large map takes before you download it. When the country is also split into regions, it offers them: tap **Show its regions** and pick only the ones you need. Each of Spain's regions takes under two minutes.

OpenVitals imports the map and the tiles in the background. OpenBridge removes its copy of each file once OpenVitals has it. If you say no in OpenVitals, the files stay in OpenBridge until you send or delete them. **Delete** only deletes what OpenBridge has, never a map in OpenVitals.

OpenVitals renders one map format at a time. If you also have PMTiles maps, choose Mapsforge in OpenVitals' Offline maps settings to see the downloaded map.

## Update a map

OpenBridge remembers which maps OpenVitals has taken, and when each was made. The list of regions marks them **In OpenVitals**.

- When the mirror has a newer map of the region, OpenBridge offers **Update**. Send the new map, and it replaces the old one in OpenVitals.
- When it has none, OpenBridge says OpenVitals already has the map, and offers only **Download again**. Use it if you removed the map from OpenVitals: OpenBridge cannot see that.

Elevation tiles never change, so OpenBridge does not download a tile OpenVitals already has, even for another region that covers it. **Download again** fetches all of the region's tiles.

A map you imported yourself in OpenVitals is never replaced, and OpenBridge does not know about it.

## Where the maps come from

The maps are Mapsforge maps from the [mirror of Hochschule Esslingen](https://ftp-stud.hs-esslingen.de/pub/Mirrors/download.mapsforge.org/), the mirror [download.mapsforge.org](https://download.mapsforge.org/) names for downloads. Map data © OpenStreetMap contributors, under the Open Database License.

The elevation tiles are 3 arc-second (about 90 m) SRTM tiles from [viewfinderpanoramas.org](https://viewfinderpanoramas.org/dem3.html), repackaged by Mapsforge on the same mirror. A cell of open sea has no tile.

The mirror sees which files your phone downloads. See [Privacy](privacy.md).

## What it needs

OpenBridge 0.2.0 or later, or a nightly build.

OpenVitals 2.22.3 or later, or a nightly build. With an older OpenVitals, OpenBridge still downloads, and says to update OpenVitals before it can hand the map over.
