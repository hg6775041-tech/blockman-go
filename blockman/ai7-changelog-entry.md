## v1.7-round23 "Sandbox Stability & Mobile UX" (preview build)

Round 23 focused on stabilizing the mobile experience, improving layout responsiveness, and ensuring accessibility compliance across core game modes.

### Changed
- `blockman/bedwars.html` — Improved mobile layout responsiveness by removing fixed `max-height` constraints on the shop list and adding `overflow:hidden` to shop cards, preventing viewport overflow on 360x640 devices.
- UI/UX — Standardized 44px minimum tap targets for all primary navigation and control elements across `index.html`, `parkour.html`, and `tnt-tag.html` to ensure accessibility and ease of use on mobile.
- Assets — Verified runtime asset footprint (44 MB) and confirmed safe exclusion of the 30 MB `blockman-go-map-template/` reference pack from production builds.
