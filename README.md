# APPLE LMS – Starter Website

**APPLE – Affiliated Philippine Public Libraries' E-Learning Platform**

This repository contains the first static frontend prototype for APPLE LMS.

## Current contents
- Responsive institutional landing page
- APPLE identity and introductory content
- Learning feature overview
- Mobile navigation
- Sign-in information notice (not real authentication)

## Important security note
GitHub Pages publishes static files to the public internet. This starter website is only the public-facing frontend. Do not place learner records, passwords, private course files, API secrets, or other confidential information in this repository.

Restricted access will be implemented in a later phase using Supabase Auth and PostgreSQL Row Level Security (RLS). The sign-in notice is intentionally not a working login form yet.

## Publish with GitHub Pages
1. Create a public repository named `apple-lms`.
2. Upload the contents of this project to the repository root (not the ZIP file itself).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch `main` and folder `/(root)`, then Save.
6. Wait for the Pages deployment to finish. Your site URL will appear in the Pages settings.

## Project structure
```text
apple-lms/
├── index.html
├── .nojekyll
├── README.md
└── assets/
    ├── css/styles.css
    └── js/app.js
```

## Planned next phases
1. Supabase project and database design
2. Authentication and approved-user onboarding
3. Role-based permissions: administrator, instructor, learner
4. Course and lesson management
5. Assessments, progress tracking, and reports
