# xshubhamg-tui

A terminal user interface (TUI) styled developer portfolio website built with React, TypeScript, and Vite.

## Features

- **TUI Aesthetic**: Styled to resemble a terminal/command-line interface using the `@webtui/css` layout engine.
- **Theme Support**: Integrated Catppuccin color scheme via `@webtui/theme-catppuccin` supporting dark mode (Mocha) and light mode (Latte).
- **Nerd Fonts Integration**: Native terminal icons rendering using `@webtui/plugin-nf` (requires a Nerd Font installed on your system to render symbols properly).
- **Responsive Layout**: Designed to scale gracefully across mobile, tablet, and desktop viewports.
- **Interactive Sections**:
  - Hero banner featuring ASCII art and a blinking terminal cursor.
  - Profile summary (About).
  - Technical skills list grouped by domain.
  - Project showcase card grid containing live URLs and repository links.
  - Education history timeline, blog posts feed simulation, hobbies, and contact details.

## Tech Stack

- **Framework**: React 19
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: `@webtui/css`, `@webtui/theme-catppuccin`, and `@webtui/plugin-nf`
- **Runtime & Package Manager**: Bun

## Getting Started

### Prerequisites

For icons and terminal glyphs to display correctly, you must have a Nerd Font (such as *JetBrains Mono Nerd Font*) installed on your system.

### Installation

Clone the repository and install dependencies using Bun:

```bash
bun install
```

### Running Locally

To run the development server with Hot Module Replacement (HMR):

```bash
bun run dev
```

Once started, open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production

To build the static files for production deployment:

```bash
bun run build
```

This compiles the TypeScript files and outputs optimized static assets to the `dist` directory.

### Preview Production Build

To test and run the production build locally:

```bash
bun run preview
```

### Linting

To run ESLint checking across the codebase:

```bash
bun run lint
```

## Directory Structure

- `src/components/`: Modular React components representing each section of the page (Navbar, Hero, About, Skills, Projects, Education, Blog, Hobbies, Contact, Footer).
- `src/hooks/`: Custom hooks, including `useTheme` for theme toggling and local storage synchronization.
- `src/index.css`: Global style layer imports and custom theme overrides.
- `src/main.tsx`: App entry point.
- `index.html`: Base page template.
