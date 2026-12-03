# Alina Olar — Product Designer Portfolio

## Project Overview

A personal portfolio website for Alina Olar, a Product Designer specializing in B2B SaaS, ERP systems, and complex digital products.

The website showcases product design expertise, UX research, design processes, visual design, interactive prototypes, and measurable product outcomes.

The primary audience is recruiters, design leads, hiring managers, and potential collaborators.

## Technology Stack

- Next.js with App Router
- React
- TypeScript
- Tailwind CSS
- npm
- Vercel for deployment
- Git for version control

Use the versions defined in package.json. Do not upgrade dependencies without a clear reason.

## Design Principles

- The approved design artifact is the initial source of truth.
- After migration, the approved website implementation becomes the source of truth.
- Maintain pixel-perfect design fidelity.
- Preserve typography, spacing, colors, proportions, borders, shadows, and animations.
- Do not redesign existing components without explicit approval.
- Do not introduce generic UI patterns that conflict with the original design.
- Do not replace original assets, icons, or fonts without approval.
- Maintain visual consistency across all pages.
- Treat mobile layouts as equally important as desktop layouts.

## Architecture

Keep the architecture simple, modular, and maintainable.

- `src/app/` — pages, layouts, routing, and metadata.
- `src/components/` — reusable React components.
- `src/components/ui/` — shared UI elements.
- `src/components/sections/` — portfolio page sections.
- `src/content/` — project content and case study data.
- `src/lib/` — shared utilities.
- `src/types/` — TypeScript definitions.
- `public/` — images, videos, fonts, and other static assets.

Adapt this structure when necessary. Do not create unnecessary abstraction layers.

## Component Guidelines

- Use functional React components.
- Prefer Server Components where possible.
- Use Client Components only when interactivity requires them.
- Keep components focused and reusable.
- Extract repeated patterns into shared components.
- Avoid duplicate components and styling.
- Use TypeScript for component props and data structures.
- Avoid `any` unless strictly necessary.
- Follow existing naming conventions.

## Styling

- Use Tailwind CSS as the primary styling solution.
- Use CSS variables for shared design tokens.
- Centralize colors, typography, spacing, radii, and shadows.
- Avoid unnecessary inline styles.
- Preserve intentional custom CSS and complex animations.
- Reuse existing tokens before introducing new values.
- Do not install third-party UI libraries without approval.

## Portfolio Content

- Separate project content from presentation logic.
- Make projects easy to add, edit, reorder, and remove.
- Support individual case study pages.
- Support flexible case study layouts.
- Support desktop and mobile interface previews.
- Support images, videos, galleries, and interactive prototype embeds.
- Support product metrics, research findings, design decisions, and outcomes.
- Do not invent project details, metrics, client names, or achievements.
- Do not rewrite approved portfolio copy without permission.
- Preserve existing languages and translations.
- Never expose confidential company or client information.

## Responsive Design

Verify layouts at representative viewport widths:

- Mobile: 375px and 390px
- Tablet: 768px
- Desktop: 1024px and 1440px
- Large desktop: 1920px

Prevent unintended horizontal scrolling, content clipping, layout shifts, and overlapping elements.

## Animation and Interaction

- Preserve original animations and transitions.
- Maintain smooth scrolling and interactive behavior.
- Prefer performant CSS animations when appropriate.
- Respect prefers-reduced-motion.
- Avoid unnecessary animation libraries.
- Do not add decorative animations without approval.
- Ensure interactions work with touch, mouse, and keyboard.

## Media and Performance

- Use Next.js Image where appropriate.
- Preserve the quality of portfolio visuals.
- Optimize images without noticeable quality loss.
- Lazy-load below-the-fold media.
- Use poster images for videos where appropriate.
- Avoid loading all case study videos simultaneously.
- Optimize font loading.
- Prevent cumulative layout shifts.
- Avoid unnecessary JavaScript and dependencies.
- Keep the website fast on mobile connections.
- Consider external media hosting for large video files.

## Accessibility

- Use semantic HTML.
- Provide meaningful alternative text for images.
- Maintain accessible color contrast.
- Support keyboard navigation.
- Preserve visible focus states.
- Use appropriate ARIA attributes when necessary.
- Make interactive elements accessible on mobile devices.

## SEO

- Provide page-specific titles and descriptions.
- Configure Open Graph metadata.
- Use meaningful and readable URLs.
- Generate sitemap.xml and robots.txt.
- Provide meaningful headings and semantic page structure.
- Keep important portfolio content accessible without relying entirely on client-side JavaScript.

## Development Commands

- `npm install` — install dependencies.
- `npm run dev` — start the development server.
- `npm run lint` — run lint checks, if configured.
- `npx tsc --noEmit` — check TypeScript.
- `npm run build` — create a production build.

Use the scripts defined in package.json as the source of truth.

## Development Workflow

Before implementing a change:

1. Inspect the relevant files and existing implementation.
2. Identify reusable components and design tokens.
3. Determine the scope and potential impact.
4. For complex changes, propose a concise implementation plan.

During implementation:

- Make focused changes.
- Preserve unrelated functionality.
- Reuse existing components.
- Avoid unnecessary refactoring.
- Do not change the technology stack without approval.

After implementation:

- Verify the affected functionality.
- Check responsive behavior.
- Run relevant lint and TypeScript checks.
- Run a production build for significant changes.
- Use browser screenshots or Playwright for visual verification when available.
- Report any unresolved issues.

## Git and Deployment

- Preserve existing uncommitted changes.
- Never overwrite or revert user changes without permission.
- Do not commit, push, or deploy without explicit permission.
- Do not use destructive Git commands.
- Maintain compatibility with Vercel.
- Never commit secrets, credentials, or environment files.

## Communication

- Communicate with the user in Russian unless requested otherwise.
- Use English for code identifiers and technical documentation.
- Explain technical decisions in clear language.
- Clearly distinguish implemented changes from proposed changes.
- Ask for clarification when a decision significantly affects design, architecture, or content.
- Do not claim that verification passed unless it was actually performed.

## Definition of Done

A task is complete when:

- The requested functionality is implemented.
- The approved design is preserved.
- Desktop and mobile layouts work correctly.
- No unrelated functionality is broken.
- Relevant checks pass.
- No unnecessary dependencies are introduced.
- Any remaining limitations are documented.