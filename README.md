# Medication
Medication Lookup and search capabilities

The JSON server data in `drug-search-app/db.json` exposes `GET /continents`
and `GET /continents/:id`. Each continent contains a `countries` array with
ISO 3166-1 alpha-2 IDs. The data includes the 193 UN member states and the
two UN observer states, assigned once using UN geographical regions (with
Central America and the Caribbean grouped under North America). Oceania
includes Australia; Antarctica has no countries.
