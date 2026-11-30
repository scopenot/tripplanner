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
- Overpass API for nearby supermarkets, fuel, pharmacies, clinics, laundries, and cafés.
- Route, POI, event, and lodging-budget seed data are currently embedded in `index.html`.

Public community endpoints have fair-use limits and are not an SLA-backed service. If the project grows, consider a hosted routing/POI provider or a self-hosted endpoint.

## Current prototype

- Three itinerary presets: short, medium, maximum.
- Editable nights per base; subsequent dates and lodging estimate recalculate.
- Main route rendered along road geometry, with always-visible distance/time labels and a separate Wellington–Picton ferry line.
- Settlement contours are loaded from OpenStreetMap/Nominatim where polygon boundaries are available; each base label uses a bed icon and stay count, plus airport arrival/departure pictograms. City geometry is cached in browser localStorage for up to one year; a faint approximate fallback outline is used when no boundary polygon is returned.
- Hovering a base animates nearby POIs, three local driving branches, and photo thumbnails (Wikipedia page images where available).
- Base markers scale with nights; click a base to reveal its local POIs.
- Hover a local POI to preview a secondary driving route; click to open its details.
- Roadside fuel stations, cafés, restaurants, supermarkets, toilets, viewpoints, and attractions are prefetched along each island's full road corridor from OpenStreetMap, assigned to individual legs, and cached in browser localStorage for 30 days. Hovering a leg reveals the cached markers; if a lookup fails, it can retry on the next hover.
- Roadside POI popups link to Google Maps for current reviews and photos. OpenStreetMap generally does not provide dependable user-review scores. POI lookups use an Overpass `around` linestring corridor, not a handful of isolated points.
- Route summary is integrated into the left sidebar; the footer has been removed. Map zoom controls sit separately from the map legend.
- Optional events and everyday-infrastructure layers.
- Cost summary and route totals.

## Important planning assumptions

- Dates and stop lengths are editable planning inputs, not confirmed bookings.
- Accommodation ranges are planning estimates copied from the supplied trip brief.
- Ferry passenger estimate excludes a confirmed vehicle fare.
- Event dates need confirmation on official organiser pages before booking.
- OSRM duration is a routing estimate; the displayed trip planning total adds 20% and does not include long sightseeing stops.
