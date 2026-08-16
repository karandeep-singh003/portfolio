# karandeep singh — portfolio

Personal portfolio site for **Karandeep Singh**, a cybersecurity undergraduate specializing in
Penetration Testing & Vulnerability Assessment (VAPT).

🔗 Live: [karandeepsingh.xyz](https://karandeepsingh.xyz)

## Concept

A surveillance-themed entry sequence gates the site before it reveals a full portfolio styled
like a VAPT engagement report:

1. Visitor lands on a blank black screen. A CSS-3D CCTV camera mounted top-right tracks the
   cursor in real time, with a live X/Y telemetry readout.
2. After ~2 seconds, a trail of glowing red footprints stamps in, leading toward the camera and
   shrinking with distance (perspective).
3. The visitor clicks the footprints in order to "trace the intrusion." On the final step, the
   camera flashes and the portfolio is revealed.

The rest of the site continues the theme: sections are framed as `whoami`, `Arsenal` (skills),
`Operations Log` (experience), `Case Files` (projects), and `Commendations` (achievements/certs),
with a terminal-styled contact block, a custom red `!` cursor, glitch text, scanlines, and 3D
tilt-on-hover cards throughout.

## Stack

Plain HTML / CSS / JavaScript — no build step, no dependencies, no framework.

- `index.html` — structure & content
- `style.css` — theme, layout, animations, CSS-3D camera geometry
- `script.js` — intro sequence logic, custom cursor, scroll reveal, tilt effect, typed text
- `profile.jpg` — processed profile photo
- `Karandeep_Singh_Resume.pdf` — downloadable resume ("dossier")
- `CNAME` — custom domain config for GitHub Pages

## Running locally

No build tools required — just open the file:

```bash
open index.html
```

or serve it locally:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deployment

Hosted on **GitHub Pages**, served from the `main` branch, with `karandeepsingh.xyz` (registered
via Hostinger) pointed at it through DNS `A`/`CNAME` records. HTTPS is auto-provisioned by GitHub
Pages once DNS is verified.

## Content source

Copy is pulled directly from Karandeep's resume — experience, projects, skills, certifications,
and achievements — restyled to match the site's security-report aesthetic without altering the
underlying facts.
