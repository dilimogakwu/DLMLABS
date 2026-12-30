# DLM! LABS

Portfolio site for DLM! LABS. Next.js (static export), React Three Fiber, Motion.

    npm install
    npm run dev      # local development
    npm run build    # static site in out/

Pushing to `main` builds and publishes the site to GitHub Pages (`.github/workflows/pages.yml`).
It is served under `/DLMLABS`, set by `BASE_PATH` in that file; remove it if you move to your own domain.

## Where things live

- `lib/projects.ts`, `lib/software.ts`, `lib/skills.ts`, `lib/contact.ts`: all site content
- `components/rig.ts`: DLM!'s poses and animation (procedural, with inverse kinematics)
- `components/scenes.tsx`: the desk, easel and DJ scenes
- `public/models/dlm.glb`: web version of the character (about 1 MB)
- `public/assets`: full-size work. `public/posters` and `public/previews` are the light card versions,
  named after the original file. Add both when adding a project.
