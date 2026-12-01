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
- The two JSON files are committed to GitHub and served as static files by Pages. Browser `localStorage` is only a secondary cache; it is not the source of truth.
- OSRM still calculates route geometry, distance, and driving time on page load. Route distance labels appear from zoom level 7 and follow the general direction of the road.
- No Overpass request is needed to show the prepared roadside POIs.

Public community endpoints have fair-use limits and are not an SLA-backed service. If the project grows, consider a hosted routing/POI provider or a self-hosted endpoint.

## Current prototype

- Three itinerary presets: short, medium, maximum.
- Editable nights per base; subsequent dates and lodging estimate recalculate.
- Main route rendered as a deduplicated road network: shared road edges are drawn once even when multiple itinerary legs use them in opposite directions. Hover previews the associated legs and stops; click pins them. Shared sections reveal stops for the associated legs. Distance/time labels use a stable, smoothed SVG text path along a broad section of the road, visible at zoom 7 and above; Wellington–Picton ferry is shown separately.
- City outlines are stored in `data/city-boundaries.json`; base labels are side callouts connected to their settlement outline and use a bed icon, stay count, and airport arrival/departure pictograms. Most outlines use 2013 Stats NZ urban-area geometry; Auckland, Christchurch, and Franz Josef are explicitly approximate footprints.
- Hovering a city contour or label opens a preview with POI markers and three clickable photo thumbnails (Wikipedia search results where available). Clicking the city pins its contour, label, panel and markers. Previews remain accessible when moving to the panel, and pinned selections remain until cleared or another object is clicked. Clear via the map button, panel, or Esc.
- POI names appear on marker hover. Both city POIs and roadside POIs use a single custom DOM callout on hover. Clicking a POI transforms that marker callout into a fixed lower-left detail card with one object-specific photo, short description, activity tags, approximate coordinates, route context where available, visit-condition notes, and a Google Maps link. The image and title both open the same object in Google Maps. No separate Leaflet tooltip or popup is created for POI details. Photo lookup uses Wikipedia page thumbnails and falls back to a clear no-photo state when no matching page image is found.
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
