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
- `data/city-boundaries.json` stores settlement polygons for the itinerary bases; `data/roadside-poi.json` stores 44 prepared roadside stop and service-hub POIs across all 11 driving legs.
- The two JSON files are committed to GitHub and served as static files by Pages. Browser `localStorage` is only a secondary cache; it is not the source of truth.
- OSRM still calculates route geometry, distance, and driving time on page load. Route distance labels appear from zoom level 7 and follow the general direction of the road.
- No Overpass request is needed to show the prepared roadside POIs.

Public community endpoints have fair-use limits and are not an SLA-backed service. If the project grows, consider a hosted routing/POI provider or a self-hosted endpoint.

## Current prototype

- Three itinerary presets: short, medium, maximum.
- Editable nights per base; subsequent dates and lodging estimate recalculate.
- Main route rendered as a deduplicated road network: shared road edges are drawn once even when multiple itinerary legs use them in opposite directions. Hover highlights the road in bright teal and reveals the POIs for all legs sharing that section. Distance/time labels appear at close zoom and rotate to follow the road direction; Wellington–Picton ferry is shown separately.
- City outlines are stored in `data/city-boundaries.json`; base labels are side callouts connected to their settlement outline and use a bed icon, stay count, and airport arrival/departure pictograms. Most outlines use 2013 Stats NZ urban-area geometry; Auckland, Christchurch, and Franz Josef are explicitly approximate footprints.
- Hovering a base animates its city contour and shows nearby POI markers without always-on labels. POI names appear on marker hover; local in-city destinations do not get separate driving lines, while longer excursions (18 km+ straight-line distance) can show a road branch. Photo thumbnails are loaded from Wikipedia where available.
- Base city contours are labelled with route order and nights; hovering a base previews three nearby POIs and photo thumbnails.
- Hover a local POI to preview its details; separate driving branches are drawn only for excursions at least 18 km from the base.
- Roadside POIs are a curated planning dataset of town service hubs and scenic stops, assigned to each leg. Town markers indicate an area with services, not a particular petrol station or café; the popup opens Google Maps to check current businesses, photos, and reviews. Ratings are not fabricated.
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
