# MP Group Phase 1 Design

**Goal:** Rebrand and redesign the entire existing frontend of `cnpm-template` from BlueMoon / Horizon UI into a distinct `MP Group` product identity with a warm premium light theme, while preserving current business logic and API behavior.

**Phase:** Phase 1 only.

**In Scope:** Frontend visual system, brand language, auth screens, admin shell, user shell, navbar, sidebar, dashboard/home, bill screens, apartment screens, resident management, profile, payment screen presentation, shared UI primitives, and all user-facing branding/text currently tied to BlueMoon or Horizon UI.

**Out of Scope:** Backend business rule changes, new payment backend integration, database migration, webhook implementation, changes to existing API contracts, or adding new domain workflows beyond what is required to support the Phase 1 redesign.

## Current State

- The project already has stable packaging and runtime structure: React 18 + Chakra UI frontend, Spring Boot backend, MySQL, and Docker Compose for dev and production-oriented flows.
- The frontend still carries strong Horizon UI template DNA:
  - purple/blue brand tokens
  - Horizon logo component
  - Horizon info menu and CTA
  - template-style navbar/sidebar/card language
  - placeholder dashboard/profile content
- BlueMoon branding still appears in page copy, page titles, profile labels, and informational content.
- Existing business screens are real and usable:
  - admin bill management
  - admin apartment management
  - admin resident management
  - user payment view
  - user/admin profile flows
- Payment-related backend foundations already exist and should be preserved for later phases:
  - `Bill.qrCodeUrl`
  - `Bill.paymentReferenceCode`
  - `Bill.paymentError`
  - admin payment confirmation
  - notifications and reminder scheduling
  - security allowance for `/api/webhook/sepay`
- The current user payment modal is not complete and only shows a placeholder message. That is a Phase 2 functional concern; Phase 1 should redesign the payment experience visually without changing payment logic.

## Product Direction

The new product identity for this phase is:

- **Brand name:** `MP Group`
- **Tone:** premium, modern, warm, composed, high-trust
- **Visual character:** bright and refined, not flashy; luxurious without becoming ornamental; clearly different from generic dashboard templates
- **Primary emotional cue:** a high-end residential operations platform rather than a startup admin template

This redesign must feel intentional and product-grade across both admin and resident experiences. Admin and user areas should look like two faces of the same system, not two unrelated templates.

## Chosen Approach

The chosen approach is to rebuild the visual system on top of the existing Chakra foundation instead of reskinning page-by-page or rewriting the frontend from scratch.

This approach is chosen because it:

- keeps regression risk low by preserving routes, API usage, and screen-level logic
- allows a strong visual departure from Horizon UI without throwing away working business screens
- creates reusable primitives for the later QR payment and business-feature phases
- produces a more coherent result than one-off per-page restyling

## Design Principles

- Preserve business behavior in Phase 1.
- Replace template identity, not just template colors.
- Build one shared visual system for auth, admin, and user experiences.
- Use light mode as the primary and authoritative experience.
- Favor spacious layout, strong hierarchy, and restrained premium accents.
- Remove fake product marketing, fake social metrics, and template CTAs.
- Make data-heavy pages feel premium through spacing, structure, and emphasis rather than decorative clutter.

## Visual System

### Color Direction

The new palette is a warm-light premium palette with gold accents.

- `Primary Accent`: champagne gold / deep amber
- `Accent Support`: muted brass / pale gold highlight
- `Base Background`: ivory / warm white
- `Surface Background`: soft stone / sand-tinted white
- `Text Primary`: graphite / charcoal
- `Text Secondary`: warm gray / olive-gray neutral
- `Borders`: thin warm neutral borders with slightly darker gold-tinted emphasis for active states
- `Status Colors`: keep semantic green / red / amber / blue distinctions, but harmonize saturation with the MP palette

The interface must avoid:

- Horizon-style purple or electric blue as brand colors
- stark pure-white-on-flat-gray generic SaaS treatment
- overuse of gradients that reduce readability

### Typography

Typography must separate brand expression from operational readability.

- `Display / Brand Headings`: a serif display family with premium character, such as `Cormorant Garamond` or `Fraunces`
- `UI / Body / Tables / Forms`: keep `Be Vietnam Pro` for clarity and language coverage

Rules:

- The display face is used for hero titles, section anchors, and branded auth moments.
- The UI face is used for all tables, forms, filters, labels, and dense operational content.
- Heading scale should create stronger distinction than the current template.

### Surfaces and Shape

- Cards should use large radii and cleaner edge treatment.
- Shadows should be soft and short, not floating-card SaaS defaults.
- Important surfaces may use subtle glass or translucent overlays only where they reinforce hierarchy.
- Interactive states should use refined elevation, border, and tint changes instead of aggressive glow.

### Motion

Motion should be minimal and meaningful:

- subtle page-load reveal
- hover elevation on cards and buttons
- smooth transitions on active navigation and modal states

No decorative motion loops or noisy micro-interactions.

## Brand Language

All visible branding must move from BlueMoon / Horizon UI to MP Group.

This includes:

- logo / wordmark
- sidebar brand area
- navbar brand text
- auth copy
- page titles and descriptions
- profile labels
- old promotional content
- Horizon info panel links and purchase CTAs

Phase 1 branding rules:

- Use `MP Group` as the public-facing product/organization name.
- Use `MP Group Residence Portal` for auth and platform-intro contexts.
- Use operational wording for admin and resident contexts instead of generic dashboard phrases.

## Information Architecture

The existing route structure remains, but the page meaning and framing become more product-specific.

### Auth Area

Routes remain under `/auth`.

The auth experience becomes a branded entry portal rather than a template login page. All auth flows must share one visual language:

- sign in
- sign up
- verify signup
- forgot password
- verify forgot password

### Admin Area

Routes remain under `/admin`.

Admin is framed as a residential operations console. Existing pages become:

- dashboard / residence overview
- profile
- apartment management
- resident management
- bill management

### User Area

Routes remain under `/user`.

User is framed as the resident portal. Existing pages become:

- resident overview
- resident profile
- payment and billing

## Shared Layout Design

### Admin and User Shell

Admin and user shells must be visually consistent but behaviorally distinct.

Shared shell traits:

- premium left sidebar with strong brand anchor
- top navigation with cleaner breadcrumb/title structure
- content canvas with more breathing room
- page header zone separate from working content zone

Admin-specific emphasis:

- denser command surface
- stronger operational summary
- clearer quick actions and management states

User-specific emphasis:

- softer welcome framing
- apartment and billing context visible earlier
- simpler action hierarchy

### Sidebar

The sidebar becomes a signature element of the redesign.

Requirements:

- replace Horizon logo with MP Group monogram/wordmark
- remove template promo card and any Horizon references
- create richer active-state styling than the current thin color bar
- use section spacing, typography, and icon rhythm that feel premium and structured
- maintain responsiveness with a redesigned mobile drawer version

### Navbar

The navbar must stop behaving like a generic template toolbar.

Requirements:

- remove Horizon documentation/purchase menu
- keep notifications, search, account menu, and responsive menu entry points only if they remain useful
- improve breadcrumb/title composition
- make notifications feel integrated with the premium brand
- simplify the avatar/account dropdown copy and actions

## Page Design by Area

### Auth Screens

Auth should become the clearest branded moment in the system.

Requirements:

- create a split or layered composition that feels editorial and premium
- present `MP Group` identity clearly
- keep forms simple and readable
- ensure all auth flows share a consistent scaffold
- use warm background atmosphere instead of the existing stock-template illustration pattern

The auth experience should communicate:

- trust
- privacy
- premium residential service

### Dashboard and Home Screens

The current BlueMoon introduction pages and placeholder home content are replaced.

Admin dashboard requirements:

- high-level operating summary
- unpaid / overdue billing highlights
- apartment and resident snapshot
- recent actions or pending work area
- clean analytics blocks without template filler widgets

User dashboard requirements:

- resident greeting and apartment context
- outstanding bills and due dates
- recent notifications
- shortcuts to profile and payment

### Bill Pages

Bill pages must become a flagship operational area.

Requirements:

- clear page header with page summary and actions
- stronger status chips and financial emphasis
- redesigned filter/search/action strip
- refined premium data table styling
- consistent create/edit/view dialogs

For user payment pages in Phase 1:

- redesign bill list and bill detail presentation
- visually reserve a proper QR payment area in the modal/detail surface
- show reference code, bill amount, status, and due date in a premium hierarchy
- do not implement new payment logic yet

### Apartment Pages

Apartment management should feel less like a raw CRUD table and more like inventory management for a premium residence.

Requirements:

- stronger apartment identity in each row/card/dialog
- better grouping of unit number, room number, area, floor, status, type
- clearer create/edit modal structure

### Resident Management

Resident management must keep current capability while improving scannability and authority.

Requirements:

- better handling of activation state and batch actions
- cleaner visual separation of destructive vs neutral actions
- notification and export actions fit the same visual language
- remove any remaining generic labels like `User Account Table` if a more product-specific title exists

### Profile

Profile pages should stop using social-style fake metrics and template profile metaphors.

Requirements:

- remove fake posts/followers/following framing
- present identity, contact information, account context, and apartment associations
- preserve password-change and related current functionality

## Shared Component Strategy

Phase 1 redesign should introduce or reshape shared UI patterns rather than patching each page independently.

Target shared component families:

- shell frame
- page header
- metric cards
- data table wrapper
- filter/action bar
- status badge
- section card
- modal / drawer presentation
- empty states
- brand block / wordmark

The implementation should favor reuse through Chakra theme and shared components before page-local overrides.

## Content and Copy Rules

- Replace all `BlueMoon` and `Horizon UI` mentions in user-facing UI.
- Replace generic template phrases like `Dashboard PRO`, `Buy Horizon UI PRO`, `See Documentation`, and similar non-product copy.
- Use concise, product-specific language.
- Prefer `resident`, `apartment`, `bill`, `payment`, `management`, `overview`, and `portal` over generic dashboard wording.

## Technical Constraints

- Keep existing routes unless there is a low-risk relabeling need inside page content.
- Keep API endpoints and request/response expectations unchanged in Phase 1.
- Do not break current auth flow, resident lookup, bill listing, notifications, or admin actions.
- Prefer Chakra theme extension and shared component redesign over large business-logic rewrites.
- Preserve mobile usability for auth, sidebar drawer, tables, and forms.

## Acceptance Criteria

Phase 1 is successful when all of the following are true:

- all visible BlueMoon / Horizon UI branding is removed from the active frontend experience
- auth, admin, and user areas share one coherent MP Group visual language
- the interface clearly uses a warm premium light theme with gold-led accents
- the result no longer resembles a lightly modified Horizon template
- all current major screens listed in scope are redesigned, not just recolored
- existing business flows still work with the same backend
- user payment pages visually support QR-based payment flow without requiring Phase 2 backend work
- navbar, sidebar, cards, buttons, badges, tables, forms, and modals feel part of one system

## Risks and Mitigations

### Risk: Rebrand remains superficial

Mitigation:

- redesign shared layout primitives first
- remove template promo/info surfaces
- replace placeholder content, not only colors

### Risk: Inconsistent quality across screens

Mitigation:

- define shared component patterns before page-by-page implementation
- use one page-header and one data-table pattern across admin and user pages

### Risk: Phase 1 accidentally expands into payment/backend work

Mitigation:

- keep payment logic unchanged in this phase
- limit payment work to interface structure and data presentation

## Future Phases

### Phase 2

- complete real QR payment experience using existing backend foundations
- audit `qrCodeUrl`, `paymentReferenceCode`, admin confirm-payment flow, notifications, and missing SePay webhook/controller pieces

### Phase 3

- add or complete additional apartment-management business features after the new UI foundation is stable
