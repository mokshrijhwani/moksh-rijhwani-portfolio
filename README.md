# Moksh Rijhwani — Personal Portfolio

A responsive, static portfolio presenting Moksh's experience in operations, healthcare operations, business intelligence, reporting and process improvement.

**Live site:** https://moksh-rijhwani-portfolio.vercel.app/

## Experience and focus

- 9 years across healthcare operations and customer operations
- Operations & Business Intelligence Analyst — Arthritis Clinic of Cypress & Katy (USA Remote)
- Previous experience at Yahoo Small Business and Flipkart
- Focus areas: MIS reporting, SLA/KPI management, process improvement, operational coordination and workflow automation

## Design and experience

The interface uses a dark graphite / navy foundation, crisp typography, restrained red highlights and distinct accent colors for capability areas. Its visual language takes cues from motorsport telemetry and technical dashboards without using official racing-team marks.

- Floating navigation with active-section indication
- Animated role rotation, with reduced-motion support
- Career timeline and education credential
- Capability panels for reporting, BI, operations, automation, platforms and team support
- Selected operational outcome metrics
- Five project case files with interactive detail modals
- Résumé link and contact form
- Responsive mobile navigation, keyboard focus styles and accessible status messaging

## Projects

The project gallery contains independent concepts and explorations covering SLA reporting, escalation tracking, workflow optimization, MIS reporting automation and quantitative trading analytics.

**Important:** Project visuals and case files are illustrative concepts, not client screenshots or claims of production deployment. The operational metrics shown are selected outcomes supplied for the portfolio and are context-dependent; they are not independently audited.

## Run locally

This is a plain HTML, CSS and JavaScript site. No package installation or build step is required.

1. Clone the repository.
2. Open `index.html` directly, or serve the repository root with VS Code Live Server.

## Deploy with Vercel

Import the repository into Vercel and select the **Other** framework preset. Use the repository root as the output directory and leave the build command empty.

## Repository structure

```
.
├── index.html
├── style.css
├── script.js
└── assets/
    ├── favicon.svg
    ├── moksh-hero.jpg
    └── Moksh_Rijhwani_CV.pdf
```

## Contact form

The form submits asynchronously to FormSubmit using the configured email destination. If delivery cannot be confirmed, the page displays a direct-email fallback. The form should be tested with a real submission after deployment; this repository update does not send a test message.

## Updating the portfolio

- Edit profile, career, education, skills, project cards and contact details in `index.html`.
- Update project case-file content in the `cases` object in `script.js`.
- Adjust layout, responsive behavior and visual styling in `style.css`.
- Replace the résumé and portrait in `assets/` when updated versions are available.
