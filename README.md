# Endless Flow

An infinite canvas application that displays a seamless grid of art tiles. Each tile features a unique image, title, and metadata generated deterministically based on its grid coordinates. Navigate the endless space by dragging with your mouse or scrolling with the wheel.

## Features

- Infinite panning and scrolling through a grid-based canvas
- Deterministic tile generation for consistent visuals per coordinate
- Responsive design with touch support
- Smooth animations and transitions
- Position indicator showing current canvas offset

## Tech Stack

- **Framework:** Next.js 16 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **UI Components:** Radix UI
- **Icons:** Lucide React

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.
   Note: The current version uses static images for tiles. They serve as placeholders until dynamic image generation is added.

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

- `app/` - Next.js app directory with layout and main page
- `components/` - React components (InfiniteCanvas, Tile, Floating, etc.)
- `hooks/` - Custom React hooks
- `lib/` - Utility functions and services
- `types.ts` - TypeScript type definitions
