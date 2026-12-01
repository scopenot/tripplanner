# NZ Trip Planner 2027

Static single-page travel planner for the February–March 2027 New Zealand road trip.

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
- `data/city-boundaries.json` stores settlement polygons for the itinerary bases; `data/roadside-poi.json` stores 44 prepared roadside stop and service-hub POIs across all 11 driving legs; `data/poi-details.json` stores object-specific descriptions, activity tags, visit-condition notes, map queries, and photo-search phrases for 66 local POIs plus 44 roadside POIs.
- The JSON files are committed to GitHub and served as static files by Pages. Browser `localStorage` is only a secondary cache; it is not the source of truth.
- OSRM still calculates route geometry, distance, and driving time on page load. Route distance labels appear from zoom level 7 and follow the general direction of the road.
- No Overpass request is needed to show the prepared roadside POIs.

Public community endpoints have fair-use limits and are not an SLA-backed service. If the project grows, consider a hosted routing/POI provider or a self-hosted endpoint.

## Current prototype

- V1 — the original 40-night itinerary, February 13–March 25, 2027, retained without changes. The former 30- and 45-night presets have been removed.
- Editable nights per base; subsequent dates and lodging estimate recalculate.
- Main route rendered as a deduplicated road network: shared road edges are drawn once even when multiple itinerary legs use them in opposite directions. Hover previews a single itinerary leg and its stops; click pins that leg. Shared sections offer a choice of overlapping legs. Distance/time labels use a stable, smoothed SVG text path along a broad section of the road, visible at zoom 7 and above; Wellington–Picton ferry is shown separately.
- Shared roads keep a deduplicated geometry but each itinerary leg is selected independently. Pointer hit-testing collects exact shared edges and neighboring visible paths within 8 pixels. The first click selects the earlier leg; repeated clicks cycle the available legs. The road detail panel offers explicit choices, and the Route tab includes a picker for any loaded leg. Distance labels show itinerary stop numbers, and only the selected leg's POIs and full road path are highlighted.
- Travel direction chevrons are drawn using the original OSRM coordinate order, with two opposing chevrons on shared road sections traveled in both directions. Chevrons remain a fixed screen size, are spaced by zoom level, and the selected leg's chevrons are emphasized. They do not intercept road clicks.
- City outlines are stored in `data/city-boundaries.json`; base labels are side callouts connected to their settlement outline and use a bed icon, stay count, and airport arrival/departure pictograms. Most outlines use 2013 Stats NZ urban-area geometry; Auckland, Christchurch, and Franz Josef are explicitly approximate footprints.
- Hovering a city contour or label reveals its POIs. Clicking the city expands its existing map label into a photo card with the itinerary dates, night count, accommodation estimate, recommended areas, nearby attractions, and service-search links. All 12 bases have a curated Wikimedia Commons image reference with author and license. Small urban POIs are visible while previewing or selecting a base; at zoom 10+ they also appear in other visible cities. The 18 km threshold applies only to additional driving routes.
- Clicking a POI expands the original marker bubble into a larger anchored map card. It stays connected to the selected coordinates by a small pointer, adjusts to the viewport, and uses the same photo, description, activity tags, coordinates, visit conditions and Google Maps links as the city card. No separate photo dialog or Leaflet popup is used. City photos use direct Commons links with a fallback; POI photos are matched by name using Wikipedia. Photo attribution and licenses for curated images are linked in the card. Esc closes the expanded cloud first, then clears the map selection.
- Expanded cards keep the original DOM node in a screen-space map overlay. City connectors start at the visible settlement boundary instead of the center; cards prefer space outside the object. Drag the header to detach and move the card within the map viewport, use the return arrow to reattach, or close with ×. City photo references were opened and visually checked on Wikimedia Commons; images are preloaded with a three-request concurrency limit, checked for actual load success, and retried using alternate image URLs if needed.
- Activity tags describe what the place is useful for (beach, swimming, viewpoints, walks, wildlife, etc.). Visit-condition notes are planning guidance, not a live weather forecast. The planner does not show a fabricated forecast for February–March 2027; current weather should be checked close to the visit.
- Event indicators appear beside city names instead of at city centers. The event layer controls the indicators.
- Roadside POIs are a curated planning dataset of town stops and scenic places, assigned to each leg. Each stop has readable tags (fuel, café, groceries, nature, etc.). Service tags are suggested search categories, not verified individual businesses. Popups provide separate Google Maps links for nearby services, and label coordinates as approximate.
- Route summary is integrated into the left sidebar; the footer has been removed. The UI uses a unified midnight-plum and ocean-teal palette, including map overlays, popups, callouts, and the route information panel.
- Optional events and everyday-infrastructure layers.
- Cost summary and route totals.

## Important planning assumptions

- Dates and stop lengths are editable planning inputs, not confirmed bookings.
- Accommodation ranges are planning estimates copied from the supplied trip brief.
- Ferry passenger estimate excludes a confirmed vehicle fare.
- Event dates need confirmation on official organiser pages before booking.
- OSRM duration is a routing estimate; the displayed trip planning total adds 20% and does not include long sightseeing stops.

## Static data attribution

- Settlement polygons: Statistics New Zealand 2013 Census Urban Area boundaries, redistributed as GeoJSON by `nzherald/nz_urban_areas_geojson`, CC BY 3.0 New Zealand. Auckland, Christchurch, and Franz Josef outlines are approximate and marked as such in the JSON.
- Roadside stop coordinates: town centroids derived from the same urban-area polygons plus manually curated scenic-stop anchors. They are planning waypoints, not verified business entrances.
