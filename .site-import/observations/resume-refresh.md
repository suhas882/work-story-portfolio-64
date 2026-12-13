# Résumé refresh observation ledger

## Source and content

- Content reference: the user-supplied `sathwik.pdf` résumé.
- The existing GitHub repository does not include a published portfolio URL, so direct browser comparison with the original site remains blocked.
- The résumé supplies identity, profile, experience, skills, education, location, and contact details, but no real project samples or showreel. The page uses abstract CSS studies as decoration and does not present them as client work.
- The Fly High Animation role is displayed with the résumé's September 2025–September 2026 dates, without describing it as current; current employment status is awaiting confirmation.

## Preview checks

Preview origin: `http://localhost:8080/`  
Desktop: 1280x1800 CSS pixels  
Phone: 390x844 CSS pixels

| Route and layout | Trigger | Expected and observed result | Status | Evidence |
| --- | --- | --- | --- | --- |
| `/`, desktop and phone | Load page | Full name, role, summary, location, headline, and design render | Passed | `screenshots/portfolio-refresh/desktop/home.png`, `screenshots/portfolio-refresh/phone/home.png` |
| `/`, desktop and phone | Click `Explore my craft` | Hash becomes `#expertise` and the practice heading enters the viewport | Passed | `screenshots/portfolio-refresh/desktop/cta-expertise.png`, `screenshots/portfolio-refresh/phone/cta-expertise.png` |
| `/`, desktop and phone | Click `Start a conversation` | Hash becomes `#contact` and the contact heading enters the viewport | Passed | `screenshots/portfolio-refresh/desktop/cta-contact.png`, `screenshots/portfolio-refresh/phone/cta-contact.png` |
| `/`, desktop and phone | Click each navigation item | Expertise, Experience, Education, and Contact sections are reached through in-page navigation | Passed | Matching `nav-*.png` files in each layout folder |
| `/`, desktop and phone | Inspect contact links | Email, phone, and LinkedIn destinations match the résumé | Passed | Link targets checked in the preview; contact sections appear in `scroll-contact.png` |
| `/`, desktop and phone | Wheel through the page | Expertise, Experience, Skills, Education, and Contact headings are reached and visible | Passed | Matching `scroll-*.png` files in each layout folder |
| `/`, desktop and phone | Check hero motion, then emulate reduced motion | Sphere motion runs normally and reduces to a near-zero duration when requested | Passed | `home.png` and `cta-expertise.png` in each layout folder |
| `/`, desktop and phone | Inspect page width and browser errors | No horizontal overflow or browser errors | Passed | Browser check output for this refresh |

## Not applicable or blocked

- No real portfolio pieces were supplied, so none were invented or claimed.
- The email, phone, and LinkedIn links were checked but not opened externally.
- Exact source-to-preview comparison remains blocked until a published portfolio URL is available.
- Current employment status remains unconfirmed; the page uses the dates as printed in the résumé.