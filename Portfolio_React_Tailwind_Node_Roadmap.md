# Portfolio Website Roadmap

## Project Goal

Build a responsive manga-inspired personal portfolio for Kshitish Kumar Panda using React.js, Tailwind CSS, and Node.js. The site should showcase identity, skills, projects, contact options, and optional multilingual or theme modes while keeping the bold comic-book visual style from the reference design.

## Recommended Tech Stack

- Frontend: React.js using a standard Create React App style setup
- Styling: Tailwind CSS
- Backend: Node.js with Express.js
- Forms: Express API endpoint with Nodemailer or a mail API provider
- Data: JSON files first, optional MongoDB later
- Icons: Lucide React
- Animations: Framer Motion
- Deployment: Vercel or Netlify for frontend, Render or Railway for backend

## Phase 1: Planning And Setup

### Objectives

- Define the portfolio sections and content structure.
- Set up the React and Node.js project foundations.
- Establish the visual direction based on the manga/comic theme.

### Tasks

- Create project folders:
  - `client/` for React frontend
  - `server/` for Node.js backend
- Initialize a standard React app.
- Install Tailwind CSS and configure global theme tokens.
- Initialize Express server.
- Create environment variable files for frontend and backend.
- Decide portfolio sections:
  - Home
  - About
  - Skills
  - Works or Projects
  - Experience
  - Contact

### Deliverables

- Working React app without Vite
- Working Express server
- Initial folder structure
- Theme direction documented

## Phase 2: Design System And Layout

### Objectives

- Build reusable UI foundations for the manga-styled interface.
- Keep the design consistent across all pages and screen sizes.

### Tasks

- Configure Tailwind theme:
  - Dark background colors
  - Red accent colors
  - Soft white typography
  - Border and shadow utilities
- Add font strategy:
  - Display font for comic-style headings
  - Clean readable font for body text
- Build reusable components:
  - `Navbar`
  - `Section`
  - `Button`
  - `SkillCard`
  - `ProjectCard`
  - `ContactForm`
  - `LanguageToggle`
  - `ThemeToggle`
- Create layout behavior:
  - Fixed or sticky navbar
  - Smooth section scrolling
  - Mobile menu
  - Responsive spacing

### Deliverables

- Tailwind design tokens
- Shared component library
- Responsive page shell

## Phase 3: Home Section

### Objectives

- Build a strong first impression matching the reference screenshot.
- Make the portfolio identity clear within the first viewport.

### Tasks

- Create manga-style hero section with:
  - Brand text: `KSHITISH.DEV`
  - Large `PORTFOLIO` title
  - Subtitle panel with name and role
  - Frontend, Backend, and DevOps feature cards
  - Primary CTA: `View My Works`
- Add radial speed-line background using CSS.
- Add hover states and subtle animation.
- Add scroll indicator.
- Ensure mobile hero does not overflow.

### Deliverables

- Fully responsive home hero
- Animated CTA and cards
- Mobile-optimized first viewport

## Phase 4: About Section

### Objectives

- Communicate who you are, what you build, and what makes your profile distinct.

### Tasks

- Add short personal introduction.
- Add highlights:
  - Full-stack development
  - UI architecture
  - Backend APIs
  - DevOps basics
- Add resume download button.
- Add stats or timeline:
  - Projects completed
  - Technologies used
  - Experience or learning milestones

### Deliverables

- About section
- Resume download support
- Personal brand copy

## Phase 5: Skills Section

### Objectives

- Present technical skills clearly while keeping the visual style energetic.

### Tasks

- Group skills by category:
  - Frontend: React, JavaScript, TypeScript, Tailwind CSS, HTML, CSS
  - Backend: Node.js, Express.js, REST APIs, JWT, MongoDB
  - DevOps: Git, GitHub, Vercel, Netlify, Render, CI basics
  - Tools: VS Code, Postman, Figma
- Add skill cards or badges.
- Add optional proficiency indicators.
- Add animated reveal on scroll.

### Deliverables

- Skills grid
- Category-based skill cards
- Responsive animations

## Phase 6: Works Or Projects Section

### Objectives

- Showcase the strongest projects with clear outcomes and links.

### Tasks

- Create project data structure:
  - Title
  - Description
  - Tech stack
  - Image
  - GitHub link
  - Live demo link
  - Featured flag
- Build project cards with:
  - Preview image
  - Tags
  - Action buttons
  - Hover effects
- Add project filters:
  - All
  - Frontend
  - Full Stack
  - Backend
- Add project detail modal or route if needed.

### Deliverables

- Project gallery
- Project filtering
- Live and GitHub links

## Phase 7: Contact Section And Backend API

### Objectives

- Allow visitors to contact you directly through the portfolio.

### Frontend Tasks

- Build contact form:
  - Name
  - Email
  - Subject
  - Message
- Add validation and error states.
- Add success and loading states.
- Add social links:
  - GitHub
  - LinkedIn
  - Email
  - X or Instagram if relevant

### Backend Tasks

- Create Express routes:
  - `GET /api/health`
  - `POST /api/contact`
- Validate request body.
- Send email using Nodemailer or a mail provider.
- Add rate limiting.
- Add CORS configuration.
- Store contact submissions only if needed.

### Deliverables

- Functional contact form
- Backend contact API
- Email notification flow

## Phase 8: Manga Mode And Language Features

### Objectives

- Add personality-driven features visible in the reference UI.

### Tasks

- Add manga mode toggle:
  - Stronger red accents
  - Comic halftone textures
  - More expressive transitions
- Add language toggle:
  - English
  - Japanese-inspired labels or Japanese language content if desired
- Store user preferences in local storage.
- Keep accessibility readable in all modes.

### Deliverables

- Manga mode
- Language toggle
- Persistent user preference settings

## Phase 9: Responsiveness And Accessibility

### Objectives

- Make the portfolio usable on phones, tablets, laptops, and large displays.

### Tasks

- Test breakpoints:
  - 360px mobile
  - 768px tablet
  - 1024px laptop
  - 1440px desktop
- Check keyboard navigation.
- Add accessible labels for icon buttons.
- Maintain readable color contrast.
- Ensure text does not overlap or overflow.
- Add reduced motion support.

### Deliverables

- Responsive UI
- Accessible navigation
- Reduced motion compatibility

## Phase 10: Performance And SEO

### Objectives

- Make the website fast, searchable, and shareable.

### Tasks

- Add metadata:
  - Title
  - Description
  - Open Graph image
  - Favicon
- Optimize images.
- Lazy-load project images.
- Split large components if needed.
- Add sitemap and robots file if deploying as a full site.
- Run Lighthouse checks.

### Deliverables

- SEO metadata
- Optimized assets
- Lighthouse performance pass

## Phase 11: Testing

### Objectives

- Verify core user flows before deployment.

### Tasks

- Test navigation links.
- Test mobile menu.
- Test project filters.
- Test contact form validation.
- Test successful contact API request.
- Test backend error handling.
- Add basic automated tests if time allows:
  - React Testing Library for components
  - Supertest for Express routes

### Deliverables

- Manual QA checklist
- Optional automated tests
- Fixed layout and form issues

## Phase 12: Deployment

### Objectives

- Publish the portfolio and connect it to a production backend.

### Tasks

- Deploy frontend to Vercel or Netlify.
- Deploy backend to Render or Railway.
- Configure environment variables.
- Set production CORS origin.
- Connect custom domain if available.
- Test deployed contact form.

### Deliverables

- Live frontend URL
- Live backend API URL
- Production-ready environment setup

## Suggested Project Structure

```txt
portfolio/
  client/
    src/
      assets/
      components/
        layout/
        ui/
        sections/
      data/
        projects.js
        skills.js
      hooks/
      styles/
      App.js
      index.js
    public/
      index.html
    tailwind.config.js
    package.json

  server/
    src/
      config/
      middleware/
      routes/
      controllers/
      utils/
      app.js
      server.js
    .env.example
    package.json
```

## Development Timeline

| Week | Focus | Outcome |
| --- | --- | --- |
| Week 1 | Setup, theme, layout | React, Tailwind, and Node foundation ready |
| Week 2 | Home, About, Skills | Main identity and technical profile complete |
| Week 3 | Projects and Contact UI | Portfolio content and form interface complete |
| Week 4 | Backend API, testing, deployment | Live production portfolio |

## Priority Checklist

- [ ] Set up a standard React app without Vite
- [ ] Install and configure Tailwind CSS
- [ ] Set up Express backend
- [ ] Build reusable layout components
- [ ] Build manga-inspired hero section
- [ ] Add About section
- [ ] Add Skills section
- [ ] Add Projects section
- [ ] Add Contact form
- [ ] Connect Contact form to Node API
- [ ] Add responsive mobile navigation
- [ ] Add manga mode and language toggle
- [ ] Optimize SEO and performance
- [ ] Test the full website
- [ ] Deploy frontend and backend

## Minimum Viable Version

The first complete version should include:

- Home hero
- About section
- Skills section
- Projects section
- Contact form
- Responsive navbar
- Node.js contact API
- Live deployment

After the MVP is complete, add advanced polish like manga mode, language switching, page transitions, project detail pages, and analytics.
