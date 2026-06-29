# AuraLocal — Hyper-Local Problem Solver

Built for the vibe2ship hackathon, "Community Hero" track.

AuraLocal lets citizens report hyper-local civic issues (waste, roads, water,
electricity, safety, stray animals), get an instant suggested next step, and
rally community support through upvoting — all in English, Hindi, or Tamil,
with voice input/output, and a glassmorphism "antigravity" interface.

---

## Why this is useful

Most civic complaints in India die in one of two ways: the citizen doesn't
know *which* department to even call, or they file a complaint into a portal
that nobody reads. AuraLocal tackles both:

- **One place to report, regardless of category.** Waste, roads, water,
  power, safety, strays — pick a category instead of hunting for the right
  department's app.
- **A clear next step, immediately.** Instead of a complaint disappearing
  into a queue, the citizen sees a concrete suggested action (e.g. "escalate
  within 24 hours, contact the water board for a pressure/valve check")
  derived from the severity and number of people they reported as affected.
- **Community weight.** Upvoting means the loudest issues — not just the
  first ones filed — surface to the top, which is closer to how local
  governments actually prioritize limited repair budgets.
- **No language barrier.** A citizen who's more comfortable in Hindi or
  Tamil gets the full interface, category names, and suggested actions in
  their language — and can speak the complaint instead of typing it.
- **A real way to escalate.** The in-app Helplines directory (see below)
  means once a citizen has logged an issue, they're one tap away from
  actually calling the right number, instead of needing to search for it.

## Daily usage — how a citizen would actually use this

1. **Morning commute:** sees a pothole or an overflowing bin. Opens
   AuraLocal, taps the mic, says the complaint out loud in their language —
   no need to stop and type.
2. **Picks severity + rough headcount affected** (e.g. "High", "~120
   people") so the suggested action reflects real urgency, not a generic
   template.
3. **Checks the community board** before filing something new — if someone
   already reported it, they upvote instead of duplicating it.
4. **Gets a suggested next step** immediately, and taps "Listen" to hear it
   read aloud in their language while they're walking.
5. **If it's urgent, opens Helplines** (phone icon, top of the dashboard)
   and taps a number to call the right department directly from their
   phone's dialer — no searching, no copy-pasting a number from Google.
6. **Premium users** (₹299/mo or ₹2,999/yr, payable via UPI) get a direct
   line to local authorities and priority placement in community voting —
   useful for RWA (Resident Welfare Association) office-bearers or local
   journalists who need faster turnaround.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm run preview
```

## Tech stack

- React + Vite
- Tailwind CSS
- lucide-react icons
- Browser-native Web Speech API (speech-to-text input, text-to-speech output)

## Features

- Login / Register / Forgot Password with live password-strength validation
- Language and Settings (theme, language, cursor) are reachable right from
  the login/register/forgot-password screens via the top-right toolbar —
  not just after signing in
- 6 themes: Midnight Neon, Emerald City, Sunset Vibe, Cyberpunk, Royal Gold,
  Aurora Holographic — plus floating particles, shimmer buttons, and a
  rotating accent ring on the logo for an "antigravity" premium feel
- English / Hindi / Tamil language switcher (quick-toggle on auth screens,
  full picker in Settings)
- 3 cursor styles: default, glowing dot, expanding ring
- Account panel (tap your avatar, top-right, once logged in): view name,
  email, phone, membership status and join date, with an Edit mode to
  update name/phone
- **Voice input/output** using the browser's native Web Speech API: tap the
  mic next to "Describe the issue" to dictate in your selected language;
  tap "Listen" on any AI-suggested solution to hear it read back. The Listen
  button now shows its state clearly (idle / speaking / "not supported") so
  it never just silently does nothing — and works around a known Chrome
  timing bug where speaking right after cancelling a previous utterance can
  get dropped.
  **Caveat:** speech support varies by browser — solid on Chrome/Android,
  limited on iOS Safari, and may be restricted inside sandboxed previews
  (like an embedded chat iframe) even though it works fine once deployed.
- **In-app Helplines directory** (phone icon in the dashboard navbar):
  verified national toll-free numbers plus a small starter set of city
  civic helplines, each a tap-to-call link. See "Helplines & future
  development" below.
- "Time Travel: Skip 1 Week" demo button that triggers the Premium upsell
  modal
- Premium plan: ₹299/month or ₹2,999/year, payable via UPI or card, with a
  clear "Not interested, continue free" opt-out
- Community issue board with 6 sample reports covering every category.
  Category names and suggested solutions are generated from the severity +
  people-affected you submit, and are fully localized — switch languages
  and every solution re-renders in that language, not just the static UI
  text.
  **Caveat:** the "suggested solution" is rule-based (built from templates
  using submitted severity/category/people-affected), not a live generative
  AI call — this app has no backend or API key wired in. To make it
  genuinely AI-generated, connect a backend endpoint and swap
  `buildSolution()` in `src/App.jsx` for a fetch to that endpoint.
- Free-text issue titles/descriptions are kept exactly as the citizen typed
  them — true machine translation of arbitrary user text needs a
  translation API and isn't faked here.

## Helplines & future development

`src/App.jsx` includes two small datasets near the top of the file:

```js
const NATIONAL_HELPLINES = [...]  // verified national toll-free numbers
const CITY_HELPLINES = [...]      // a 3-city starter sample
```

**National numbers (verified against official/government sources, current
as of mid-2026):**

| Number | Purpose |
|---|---|
| **112** | All emergencies — police, fire, ambulance (unified national emergency number; older numbers like 100/101/102/108 still work during the ongoing transition) |
| **1930** | Cyber crime / online financial fraud |
| **1915** | Consumer complaints (National Consumer Helpline) |
| **1098** | Child helpline |
| **14567** | Senior citizens helpline (Elderline) |
| **181** | Women's helpline |

**City civic helplines (starter sample only — verify before relying on
them, and expand per your deployment city):**

| City | Number |
|---|---|
| Bengaluru, Karnataka | 1533 (BBMP/GBA civic) |
| Delhi | 155305 (MCD) |
| Chennai, Tamil Nadu | 1913 (Greater Chennai Corporation) |

**Roadmap for future development:**

1. **Per-department numbers, not just per-city.** Right now the city list
   is a single general civic helpline per city. A real production version
   should map *category → state/city → number*, since electricity (DISCOM),
   water board, and municipal corporation are usually three different
   phone numbers, not one. Structure this as a JSON/config file (e.g.
   `src/data/helplines.json`) keyed by state and category, so it can be
   updated without touching component code.
2. **Auto-detect the user's city** (via the state/city they entered when
   reporting, or device geolocation) and show only the relevant local
   numbers instead of a fixed sample list.
3. **Crowdsource and verify.** Civic helpline numbers change often and vary
   ward-by-ward in big cities. Consider letting verified local government
   accounts (not just any user) submit/update numbers, with a review step.
4. **Link each issue category to its matching helpline** directly on the
   issue card (e.g. a "Call the water board" button right next to a water
   supply complaint), rather than a separate directory page.
5. **Real AI integration.** Wire `buildSolution()` to an actual backend (for
   example, an Anthropic API call) so suggested actions reflect genuine
   analysis of the free-text description, not just templated text from
   severity/category/people-affected.
6. **Real-time status tracking.** Once a citizen calls or escalates, let
   them log the outcome on the same issue card, so the community can see
   which departments are actually responsive.
# Aurolocal
# Aurolocal
