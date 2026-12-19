# ParkFlow Admin Portal

A static multi-page admin dashboard for ParkFlow Bangladesh. It uses HTML5 and CSS3 only; all displayed records are hardcoded demo data. Each page loads one dedicated local stylesheet containing its page styles and the shared visual system.

## Open locally

Open index.html in a browser. It redirects to login.html. The sign-in link opens the overview page without authenticating. Inter loads from Google Fonts when the browser has network access; system UI fonts are the fallback.

## Pages and stylesheets

| Page | HTML | CSS |
| --- | --- | --- |
| Sign in | login.html | css/login.css |
| System overview | pages/overview.html | css/overview.css |
| Parking managers | pages/managers.html | css/managers.css |
| Driver approvals | pages/approvals.html | css/approvals.css |
| Parking locations | pages/locations.html | css/locations.css |
| Parking space management | pages/spaces.html | css/spaces.css |
| Dynamic pricing | pages/pricing.html | css/pricing.css |
| Violation categories | pages/violations.html | css/violations.css |
| System reports | pages/reports.html | css/reports.css |

## JS and backend hooks

The HTML is prepared for later JavaScript wiring. Planned browser flow: page controls → JavaScript fetch calls → Express API → MySQL.

| Hook | Current use | Later integration |
| --- | --- | --- |
| data-id | Stable table-row key such as MGR-1024, LOC-001, or RPT-2506-018 | Match a rendered row to its database record |
| data-space | Space code such as A01 | Update a parking space record |
| data-status | Machine-readable state on badges and spaces | Apply filters and render state changes |
| data-action | Button or link intent such as suspend-manager or approve-driver | Attach event handlers and call API endpoints |
| id="stat-*" | Numeric summary fields | Replace hardcoded values with fetched aggregates |
| id="price-*" | Rate summary values | Recalculate pricing previews in JavaScript |
| Form name values | Login, manager, location, space, and pricing fields | Serialize user input into API requests |

Add/edit dialogs use CSS :target and the mobile menu uses the checkbox pattern, so they can be previewed without JavaScript. Search, filters, actions, charts, and exports remain static until the API is connected.
