# ParkFlow Parking Manager Portal

Static HTML5 and CSS3 manager portal for the sample Bashundhara City Parking location in Dhaka. All displayed figures and records are fake sample data. No JavaScript, framework, or build step is used.

## Open locally

Open `index.html` directly in a browser. It redirects to `pages/overview.html`. Each manager page can also be opened directly from `pages/`. Navigation and modal states use relative links and CSS `:target`. The Inter font is loaded from Google Fonts when online; system UI is used as a fallback.

## Pages

- `pages/overview.html` — operational stats, occupancy and revenue charts, recent reservations
- `pages/spaces.html` — Basement Level 2 spaces and add-space modal
- `pages/reservations.html` — reservation table and add-reservation modal
- `pages/otp.html` — OTP entry and `#verified` sample success state
- `pages/violations.html` — violations table and add-violation modal
- `pages/chat.html` — static driver conversation and message composer
- `pages/reports.html` — report table and download action placeholder

## Future JS / API hooks

| Hook | Page | Intended wiring |
|---|---|---|
| `#stat-total-spaces`, `#stat-occupied`, `#stat-available`, `#stat-blocked`, `#stat-today-revenue` | Overview | Populate metrics from location and revenue APIs |
| `#occupancy-range[name="period"]` | Overview | Request chart series for a selected period |
| `#reservations-table` rows `[data-id]` and badges `[data-status]` | Overview, Reservations | Hydrate reservations; filter by booking status |
| `form[role="search"] [name="q"]` | Reservations, Violations, Reports | Search records by ID, driver, space, or description |
| `[data-action="filter"]` | Reservations, Violations, Reports | Open and apply table filter controls |
| `.space-tile[data-space][data-status]` | Spaces | Load status per space and cycle `available`, `occupied`, `blocked` |
| `#level-select[name="level"]` | Spaces | Load the selected basement floor plan |
| `#add-space-form` (`[name="level"]`, `[name="space_code"]`) | Spaces | Validate and create a space record |
| `#add-reservation-form` (`[name="driver"]`, `[name="space"]`, `[name="start_time"]`, `[name="duration"]`) | Reservations | Create a reservation through the API |
| `#otp-form [name="otp"]` | OTP | Verify the six-digit check-in / check-out code |
| `#verified` | OTP | Render the reservation and driver returned by OTP verification |
| `#add-violation-form` (`[name="reservation_driver"]`, `[name="rule"]`, `[name="notes"]`) | Violations | Submit a violation record |
| `.chat__conversation[data-id]`, `#chat-form [name="message"]` | Chat | Load conversation history and send new messages |
| `[data-action="download-report"]`, report rows `[data-id]` | Reports | Generate and download the selected report |
| `[data-action]` | All pages | Bind actions to page controls |

The search, filter, add, verify, chat, and download controls are visual/static placeholders. Add JavaScript and API handlers later to make them operate on live data.
