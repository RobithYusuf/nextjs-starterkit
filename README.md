# TailAdmin Next.js - Free Next.js Tailwind Admin Dashboard Template

TailAdmin is a free and open-source admin dashboard template built on **Next.js and Tailwind CSS** providing developers with everything they need to create a feature-rich and data-driven: back-end, dashboard, or admin panel solution for any sort of web project.

![TailAdmin - Next.js Dashboard Preview](./banner.png)

With TailAdmin Next.js, you get access to all the necessary dashboard UI components, elements, and pages required to build a high-quality and complete dashboard or admin panel. Whether you're building a dashboard or admin panel for a complex web application or a simple website.

TailAdmin utilizes the powerful features of **Next.js 16** and common features of Next.js such as server-side rendering (SSR), static site generation (SSG), and seamless API route integration. Combined with the advancements of **React 19** and the robustness of **TypeScript**, TailAdmin is the perfect solution to help get your project up and running quickly.

## Overview

TailAdmin provides essential UI components and layouts for building feature-rich, data-driven admin dashboards and control panels. It's built on:

- Next.js 16.5 (App Router, Turbopack)
- React 19.3
- TypeScript 6
- Tailwind CSS 4.3
- FullCalendar 7, ApexCharts 4, flatpickr, react-dropzone and jsvectormap
- Vitest 5 and Testing Library for tests, ESLint 9 and Prettier for code style

This is a front-end template: it has **no database, API or working authentication**. See [Before you go live](#before-you-go-live).

### Quick Links

- [✨ Visit Website](https://tailadmin.com)
- [📄 Documentation](https://tailadmin.com/docs)
- [⬇️ Download](https://tailadmin.com/download)
- [🖌️ Figma Design File (Community Edition)](https://www.figma.com/community/file/1463141366275764364)
- [⚡ Get PRO Version](https://tailadmin.com/pricing)

### Demos

- [Free Version](https://nextjs-free-demo.tailadmin.com)
- [Pro Version](https://nextjs-demo.tailadmin.com)

### Other Versions

- [Next.js Version](https://github.com/TailAdmin/free-nextjs-admin-dashboard)
- [React.js Version](https://github.com/TailAdmin/free-react-tailwind-admin-dashboard)
- [Vue.js Version](https://github.com/TailAdmin/vue-tailwind-admin-dashboard)
- [Angular Version](https://github.com/TailAdmin/free-angular-tailwind-dashboard)
- [Laravel Version](https://github.com/TailAdmin/tailadmin-laravel)

## Installation

### Prerequisites

- Node.js 22.22.2+, 24.15+ or 26+ (`.nvmrc` selects version 26)
- npm 10 or later

### Getting started

```bash
git clone https://github.com/RobithYusuf/nextjs-starterkit.git
cd nextjs-starterkit
npm install
cp .env.example .env.local # optional
npm run dev
```

Open <http://localhost:3000>. The `--legacy-peer-deps` flag is no longer needed.

Use npm: the `overrides` in `package.json` replace vulnerable indirect dependencies, and Yarn and pnpm read that setting from a different place.

> Windows users: place the repository near the root of your drive if you face issues while cloning.

### Scripts

| Command                           | What it does                                     |
| --------------------------------- | ------------------------------------------------ |
| `npm run dev`                     | Start the development server                     |
| `npm run build` / `npm start`     | Build for production / serve that build          |
| `npm run check`                   | Formatting, lint, types and tests in one command |
| `npm run lint`                    | ESLint                                           |
| `npm run typecheck`               | TypeScript                                       |
| `npm test` / `npm run test:watch` | Run the tests once / on every change             |
| `npm run format`                  | Format all files, including Tailwind class order |

## Make it yours

| To change                                        | Edit                                                    |
| ------------------------------------------------ | ------------------------------------------------------- |
| Name, description, public URL                    | `.env.local` (see `.env.example`)                       |
| Logos, default theme (light, dark or system)     | `src/config/site.ts`                                    |
| Sidebar menu, which the page search uses as well | `src/config/navigation.ts`                              |
| Colors, fonts, shadows, breakpoints              | `@theme` in `src/app/globals.css`                       |
| Signed-in user                                   | `getCurrentUser()` in `src/lib/auth.ts`                 |
| Sign-in, sign-up and reset-password logic        | `src/app/(full-width-pages)/(auth)/actions.ts`          |
| Security headers, sites that may frame the app   | `next.config.ts`, `CSP_FRAME_ANCESTORS` in `.env.local` |

To add a page, copy `src/app/(admin)/(others-pages)/blank` and add its path to `src/config/navigation.ts`. A test fails when the menu links to a page that does not exist.

`next dev` writes `AGENTS.md`, which points coding agents to the documentation of the installed Next.js version. Set `agentRules: false` in `next.config.ts` if you do not want it.

Search the code for `TODO` to find every place that expects your own logic.

### Project structure

```text
src/
  app/          Pages. (admin) has the sidebar, (full-width-pages) does not
  components/   Interface components, grouped by feature
  config/       Site settings and the menu
  context/      Theme and sidebar state
  layout/       Sidebar, header and page frame
  lib/          Helpers without interface: dates, class names, validation
tests/          Vitest tests
```

## Before you go live

- **Authentication.** Every page is public. The forms validate their input on the server, then say that no provider is connected. Connect one in `actions.ts`, return the session user from `getCurrentUser()`, and check the session on the server for every protected page and action.
- **Content Security Policy.** The policy only allows the app's own scripts, images and connections. Add the origins of your API, image host or analytics in `next.config.ts`, or the browser will block them. Pages are static, so inline scripts are allowed; use [nonces](https://nextjs.org/docs/app/guides/content-security-policy) if you need a stricter policy.
- **Embedding.** Other sites cannot show the app in an `<iframe>` by default. Set `CSP_FRAME_ANCESTORS` before building to allow some.
- **Uploads.** The dropzone checks type and size in the browser only. Check both again on the server.
- **ApexCharts.** Versions 4.7.0 (`apexcharts`) and 1.7.0 (`react-apexcharts`) are pinned because they are the last ones under the MIT license. Read the new license before upgrading.

## Components

TailAdmin is a pre-designed starting point for building a web-based dashboard using Next.js and Tailwind CSS. The template includes:

- Sophisticated and accessible sidebar
- Data visualization components
- Profile management, custom 404 and error pages
- Tables and Charts (Line and Bar)
- Calendar with adding, editing and deleting events
- Page search in the header (⌘K / Ctrl+K)
- Sign-in, sign-up and reset-password forms and input elements
- Alerts, Dropdowns, Modals, Buttons and more
- Can't forget Dark Mode 🕶️

All components are built with React and styled using Tailwind CSS for easy customization.

## Feature Comparison

### Free Version

- 1 Unique Dashboard
- 30+ dashboard components
- 50+ UI elements
- Basic Figma design files
- Community support

### Pro Version

- 7 Unique Dashboards: Analytics, Ecommerce, Marketing, CRM, SaaS, Stocks, Logistics (more coming soon)
- 500+ dashboard components and UI elements
- Complete Figma design file
- Email support

To learn more about pro version features and pricing, visit our [pricing page](https://tailadmin.com/pricing).

## Changelog

### Version 2.3.0 - [December 25, 2026]

#### Updated

- Next.js 16.5, React 19.3, TypeScript 6, Tailwind CSS 4.3, FullCalendar 7, react-dropzone 20, tailwind-merge 3
- Replaced the unmaintained `@react-jvectormap` packages with `jsvectormap`
- Removed unused packages: swiper, react-dnd, autoprefixer, `@tailwindcss/forms`
- Node.js 22.22.2 or later is required

#### Security

- `npm audit` reports 0 vulnerabilities (was 24)
- Added a Content Security Policy and other security headers
- Sign-in and sign-up forms no longer put the email address and password in the page URL
- Videos use youtube-nocookie.com, and the dropzone no longer accepts SVG files

#### Added

- Settings in `src/config` and `.env.local`, menu driven by one file, page search
- Server-side validation for the auth forms, and the missing reset-password page
- Error and loading pages, tests, and the `check`, `typecheck`, `test` and `format` scripts

#### Fixed

- Calendar events moved one day in time zones ahead of UTC, and could be saved without a title
- Recent Orders showed prices under Category and categories under Price
- The theme flashed on load in dark mode
- Modals, menus, selects, switches and icon buttons now work with a keyboard and a screen reader

#### Breaking changes in components

- `DropdownItem` has no `tag` or `baseClassName` prop: pass `href` for a link
- `useSidebar` no longer has `activeItem`, `openSubmenu` and their setters
- `Button` renders `type="button"` by default: pass `type="submit"` to submit a form

### Version 2.2.2 - [December 30, 2025]

- Fixed date picker positioning and functionality in Statistics Chart.

### Version 2.1.0 - [November 15, 2025]

- Updated to Next.js 16.x
- Fixed all reported minor bugs

### Version 2.0.2 - [March 25, 2025]

- Upgraded to Next.js 16.x for [CVE-2025-29927](https://nextjs.org/blog/cve-2025-29927) concerns
- Included overrides vectormap for packages to prevent peer dependency errors during installation.
- Migrated from react-flatpickr to flatpickr package for React 19 support

### Version 2.0.1 - [February 27, 2025]

#### Update Overview

- Upgraded to Tailwind CSS v4 for better performance and efficiency.
- Updated class usage to match the latest syntax and features.
- Replaced deprecated class and optimized styles.

#### Next Steps

- Run npm install or yarn install to update dependencies.
- Check for any style changes or compatibility issues.
- Refer to the Tailwind CSS v4 [Migration Guide](https://tailwindcss.com/docs/upgrade-guide) on this release. if needed.
- This update keeps the project up to date with the latest Tailwind improvements. 🚀

### v2.0.0 (February 2025)

A major update focused on Next.js 16 implementation and comprehensive redesign.

#### Major Improvements

- Complete redesign using Next.js 16 App Router and React Server Components
- Enhanced user interface with Next.js-optimized components
- Improved responsiveness and accessibility
- New features including collapsible sidebar, chat screens, and calendar
- Redesigned authentication using Next.js App Router and server actions
- Updated data visualization using ApexCharts for React

#### Breaking Changes

- Migrated from Next.js 14 to Next.js 16
- Chart components now use ApexCharts for React
- Authentication flow updated to use Server Actions and middleware

[Read more](https://tailadmin.com/docs/update-logs/nextjs) on this release.

### v1.3.4 (July 01, 2024)

- Fixed JSvectormap rendering issues

### v1.3.3 (June 20, 2024)

- Fixed build error related to Loader component

### v1.3.2 (June 19, 2024)

- Added ClickOutside component for dropdown menus
- Refactored sidebar components
- Updated Jsvectormap package

### v1.3.1 (Feb 12, 2024)

- Fixed layout naming consistency
- Updated styles

### v1.3.0 (Feb 05, 2024)

- Upgraded to Next.js 14
- Added Flatpickr integration
- Improved form elements
- Enhanced multiselect functionality
- Added default layout component

## License

TailAdmin Next.js Free Version is released under the MIT License.

## Support

If you find this project helpful, please consider giving it a star on GitHub. Your support helps us continue developing and maintaining this template.
