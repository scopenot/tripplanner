# NZ Trip Planner 2027

Static single-page travel planner for the February–March 2027 New Zealand road trip.

## V3 places

Open `#highlights` to see the trip suggestions in itinerary order or `#ellerslie` for the Auckland car show on 14 February. Each entry in `V3_HIGHLIGHTS` in `data/v3-places.js` can be linked by its ID after the hash. Entries without coordinates extend existing points (The Strand, Wainui and New Brighton). The car show also appears in the V3 calendar. Open `#optional` for Highlands Motorsport Park on the drive from Queenstown to Dunedin and the TranzAlpine day trip from Christchurch to Arthur’s Pass. Both are also linked from their respective city cards. Optional outings and admission fees are excluded from route and budget totals.

Open `#kaiteriteri` for the eight sights near Nelson. The outing reuses the two Abel Tasman beach cards and adds six pins in `data/v3-places.js`. Coastal viewpoints and beaches share a walking start where appropriate. The map pins mark the sights, while driving directions lead to the approach. These optional stops do not affect overnight stays, mileage or costs.

The map uses the same activity symbol for a place across the catalogue, city cards and driving legs. The place-type filter combines with the base or leg filter and name search. The four geothermal excursions from Tauranga include access details and operator links. Open `#tauranga-volcanoes` for the volcanic places associated with that base.

The **Места** switch and sidebar use one catalogue for city POIs, linked guide destinations, excursion stops and roadside stops on the active V3 legs. Each place has one marker and can belong to multiple visits and driving legs. The catalogue can be searched by name or filtered by visit or leg. The two Christchurch stays have separate filters. The Abel Tasman overview links to its six stops. Live infrastructure and dated events have independent controls.

The 45 detailed excursion entries retain their one-way driving estimates, photos and practical notes. Day trips are excluded from itinerary totals. The local WebP previews in `data/coastal-photos/` are resized Wikimedia Commons photographs with individual attribution in each card and in `data/v3-day-trips.js`. Representative locations for previously link-only guide destinations and reviewed name aliases are in `data/v3-places.js`.

## Hosting

The app is plain HTML/CSS/JavaScript. No build step, package manager, backend, or GitHub Actions workflow is required.

To publish with GitHub Pages:

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**, then save.
4. GitHub will publish `index.html` at the repository Pages URL.

## Data and services

- Leaflet + OpenStreetMap tiles for the map.
- OSRM public routing demo for road geometry, distance, and driving-time estimates.
- `data/city-boundaries.json` covers the cities in all three itineraries. Wānaka uses the Stats NZ 2013 polygon. Queenstown retains its dashed offline outline and requests the official 2026 polygon on load. The roadside dataset includes 13 active V2 driving legs and the original V1 lists.
- The JSON files are committed to GitHub and served as static files by Pages. Browser `localStorage` is only a secondary cache; it is not the source of truth.
- OSRM calculates the active version's road geometry, distance, and driving time. Requests are limited to four concurrent workers; geometry is cached by ordered endpoint pair (30 days locally). Version switches invalidate obsolete results and reuse common routes. Stored estimates, including verified OSRM distances and durations for the Wānaka legs, are shown explicitly as approximate until OSRM results arrive. No synthetic road geometry is drawn for failed requests. Route distance labels appear from zoom level 7 and follow the general direction of the road.
- No Overpass request is needed to show the prepared roadside POIs.

Public community endpoints have fair-use limits and are not an SLA-backed service. If the project grows, consider a hosted routing/POI provider or a self-hosted endpoint.

## Current prototype

- **V3 · Tauranga и Dunedin (default)** covers 40 nights and 10 overnight stays in 9 cities. Auckland 7 → Hamilton (transit on February 20) → Tauranga 6 → Gisborne 2 → Napier 3 → Wellington 3 → Nelson 3 → Christchurch 2 → Queenstown 4 → Dunedin 3 → Christchurch 7. The March 6 car ferry connects Wellington to Picton. The two Christchurch visits have separate dates, route numbers and lodging totals. V3 is defined in `data/v3-itinerary.js`. New outlines use the same Stats NZ source; city photos credit the Wikimedia Commons author and license in the card.
- **V2 · Wānaka и Queenstown** covers 40 nights and 14 bases, February 13–March 25, 2027. Overnight order and nights: Auckland 5 → Rotorua 3 → Gisborne 3 → Napier 2 → Wellington 3 → Richmond 3 → Hokitika 1 → Franz Josef 1 → Wānaka 2 → Cromwell 2 → Queenstown 4 → Te Anau 2 → Twizel 2 → Christchurch 7. The March 1 ferry carries the car from Wellington to Picton.
- **V1 · Два острова** — the original 40-night, 12-base itinerary remains available with its original base objects, coordinates, attraction lists, night counts, and lodging ranges. Both versions use the common map UI. Visitors can switch between the three published itineraries.
- To revise the trip with Codex, edit V2 night counts, tourist guidance and practical notes in `data/v2-guide.js`; change base order or coordinates in `index.html` and publish the reviewed change through GitHub. Dates and lodging estimates use the nights defined for each stop. The public page has no itinerary editor or server-side save endpoint.
- Main route rendered as a deduplicated road network: shared road edges are drawn once even when multiple itinerary legs use them in opposite directions. Hover previews a single itinerary leg and its stops; click pins that leg. Shared sections offer a choice of overlapping legs. Distance/time labels use a stable, smoothed SVG text path along a broad section of the road, visible at zoom 7 and above; Wellington–Picton ferry is shown separately.
- Shared roads keep a deduplicated geometry but each itinerary leg is selected independently. Pointer hit-testing collects exact shared edges and neighboring visible paths within 8 pixels. The first click selects the earlier leg; repeated clicks cycle the available legs. The road detail panel offers explicit choices, and the Route tab includes a picker for any loaded leg. Distance labels show itinerary stop numbers, and only the selected leg's POIs and full road path are highlighted.
- Travel direction chevrons are drawn using the original OSRM coordinate order, with two opposing chevrons on shared road sections traveled in both directions. Chevrons remain a fixed screen size, are spaced by zoom level, and the selected leg's chevrons are emphasized. They do not intercept road clicks.
- City outlines are stored in `data/city-boundaries.json`; base labels are side callouts connected to their settlement outline and use a bed icon, stay count, and airport arrival/departure pictograms. Most outlines use 2013 Stats NZ urban-area geometry; Auckland, Christchurch, and Franz Josef are explicitly approximate footprints.
- Hovering a city contour or label reveals its POIs. Clicking the city expands its existing map label into a photo card with the itinerary dates, night count, accommodation estimate, recommended areas, nearby attractions, and service-search links. All 14 bases have a curated Wikimedia Commons image reference with author and license; the Queenstown image is Lawrence Murray's CC BY 2.0 photograph from Bob's Peak. Small urban POIs are visible while previewing or selecting a base; at zoom 10+ they also appear in other visible cities. The 18 km threshold applies only to additional driving routes.
- Clicking a POI expands the original marker bubble into a larger anchored map card. It stays connected to the selected coordinates by a small pointer, adjusts to the viewport, and uses the same photo, description, activity tags, coordinates, visit conditions and Google Maps links as the city card. No separate photo dialog or Leaflet popup is used. City photos use direct Commons links with a fallback; POI photos are matched by name using Wikipedia. Photo attribution and licenses for curated images are linked in the card. Esc closes the expanded cloud first, then clears the map selection.
- Expanded cards keep the original DOM node in a screen-space map overlay. City connectors start at the visible settlement boundary instead of the center; cards prefer space outside the object. Drag the header to detach and move the card within the map viewport, use the return arrow to reattach, or close with ×. City photo references were opened and visually checked on Wikimedia Commons; images are preloaded with a three-request concurrency limit, checked for actual load success, and retried using alternate image URLs if needed.
- Activity tags describe what the place is useful for (beach, swimming, viewpoints, walks, wildlife, etc.). Visit-condition notes are planning guidance, not a live weather forecast. The planner does not show a fabricated forecast for February–March 2027; current weather should be checked close to the visit.
- Event dates are matched dynamically against the active version's overnight dates (check-in inclusive, check-out exclusive). The calendar links the organizers; the Events map layer shows matching event names and dates on the corresponding base labels. Wānaka A&P Show matches Cromwell in V1 and Queenstown in V2; the V2 Queenstown stay also matches the Saturday Remarkables Market. Te Matatini remains excluded.
- Roadside POIs are a curated planning dataset of town stops and scenic places, assigned to each leg. Each stop has readable tags (fuel, café, groceries, nature, etc.). Service tags are suggested search categories, not verified individual businesses. Popups provide separate Google Maps links for nearby services, and label coordinates as approximate.
- Route summary is integrated into the left sidebar; the footer has been removed. The UI uses a unified midnight-plum and ocean-teal palette, including map overlays, popups, callouts, and the route information panel.
- Map layers are controlled from the header. On screens up to 850 px wide, tap the Route handle or drag it up to open the itinerary and down to return to the map.
- Cost summary and route totals.

## Important planning assumptions

- Dates and stop lengths are planning estimates maintained in the repository.
- Accommodation ranges for existing bases retain the supplied planning estimates. Queenstown V2 uses NZ$250–380/night (NZ$1,000–1,520 for four nights), a planning allowance for two adults, not a confirmed booking quote. Reference: https://elementescapes.co.nz/accommodation/marina-apartments-queenstown/. V1 housing NZ$6,890–9,650; V2 housing NZ$7,160–10,160 (NZ$179–254/night) for the published itineraries. Wānaka uses a planning allowance of NZ$230–350/night for two adults, or NZ$460–700 for the stay. Rental remains NZ$3,967.60, February 17 10:00 Auckland City to March 24 10:00 Christchurch City; flight dates unchanged. V2 fuel allowance scales the prior planning range by the new main-road distance; additional excursions are not individually budgeted. The budget displays a total excluding airfares and the vehicle ferry tariff.
- Ferry passenger estimate excludes a confirmed vehicle fare.
- Event dates were checked against linked organizer/public sources on December 1, 2026; recheck before travel.
- OSRM duration is a routing estimate; the displayed trip planning total adds 20% and does not include long sightseeing stops.

## Static data attribution

- Settlement polygons: Statistics New Zealand 2013 Census Urban Area boundaries, redistributed as GeoJSON by `nzherald/nz_urban_areas_geojson`, CC BY 3.0 New Zealand. Auckland, Christchurch, Franz Josef, and the offline Queenstown planning footprint are explicitly approximate. Queenstown's official-source query uses Stats NZ Urban Rural Areas 2026: https://services2.arcgis.com/vKb0s8tBIA3bdocZ/arcgis/rest/services/Urban_Rural_Areas_2026/FeatureServer/0. A live response could not be verified in the editing environment; the client uses the dashed fallback if it cannot retrieve a valid polygon.
- Roadside stop coordinates: town centroids derived from the same urban-area polygons plus manually curated scenic-stop anchors. They are planning waypoints, not verified business entrances.

- Wānaka boundary: [Stats NZ urban area 293](https://github.com/nzherald/nz_urban_areas_geojson/blob/master/geojson/293.geojson), simplified for display. Town and locality coordinates are planning anchors from the [NZTA place names layer](https://spatial.nzta.govt.nz/portal/rest/services/Hosted/PlaceNames/FeatureServer/0). New Wānaka POIs link their coordinate sources in `data/poi-details.json`. The two lakefront pins are shore viewpoints. The Mount Iron pin is the highway trailhead car park. [Regional visitor map and driving times](https://www.lakewanaka.co.nz/content/uploads/2024/08/J002521_LWT_Visitor-Map_480x345_Regional_Digital.pdf).
- Wānaka photograph bundled with the site: [Lonely tree of Wanaka](https://commons.wikimedia.org/wiki/File:Lonely_tree_of_Wanaka.jpg) by Tom Hall, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). The original aspect ratio is preserved in the file; the card crops it to fit.

## Validation (V2)

- Source-level comparison verified that V1's original base array is identical to the preceding commit. Both versions sum to 40 nights and end on March 25, 2027; V2 matches all 14 supplied check-in/check-out dates.
- JavaScript syntax, data-version compatibility, POI coverage for every driving leg and local attraction, lodging arithmetic, and event overlap checks passed.
- Desktop and narrow-screen browser checks exercised V2 → V1 → V2, all 14 city cards, the six Wānaka POIs, the local photo and credit, and roadside lists for the three Central Otago legs. OSRM returned routes for Franz Josef–Wānaka, Wānaka–Cromwell and Cromwell–Queenstown.
