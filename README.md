# ParkFlow Web

Unified static ParkFlow project for Dhaka, Bangladesh. The public site is the project entry point; the driver, parking manager, and admin portals are organized under `portals/`. Each portal keeps its own pages, styles, and assets so it can be extended independently. Everything is hardcoded sample data; a small JavaScript handler routes demo sign-ins to the selected portal, but authentication is not connected to a backend.

## Open locally

Open `index.html` directly in a browser to start at the public landing page. The **Portals** section below lists the entry pages for the other applications. Each site uses relative links and can also be served from this folder by any static file server. Inter is loaded from Google Fonts, so the system font fallback appears offline.

## Project map

| Area | Entry page | Contents |
|---|---|---|
| Public website | `index.html` | Landing, Find Parking, location details, pricing, support, login, register, forgot password |
| Driver portal | `portals/driver/login.html` | Driver sign-in, dashboard, parking, reservations, check-in, payments, history, messages, profile, settings, violations |
| Parking manager | `portals/manager/index.html` | Overview, parking spaces, reservations, OTP verification, violations, driver chat, reports |
| Admin portal | `portals/admin/index.html` | Admin sign-in and locations, spaces, managers, pricing, approvals, reports, violations |

## Styles and assets

- `css/` — public website stylesheets
- `js/` — public website interactions, including demo login routing
- `assets/images/` — public website favicon
- `portals/driver/css/` — driver portal stylesheets
- `portals/manager/css/` — manager portal shared stylesheets
- `portals/admin/css/` — admin portal stylesheets
- Each portal has its own `assets/` directory where needed.

## Future data hooks

The public and manager pages retain their IDs, `name`, `data-id`, `data-status`, and `data-action` hooks. Manager page details and API wiring notes are in [`portals/manager/README.md`](portals/manager/README.md). Admin and public notes remain in their respective README or page markup. Search, filtering, form submission, reservations, OTP verification, chat, and report actions are static placeholders until JavaScript and the Node.js/MySQL backend are connected.
