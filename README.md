# Social Media Feed Component

A modern, responsive social media feed built with React, TypeScript, and Tailwind CSS.

## Features

- **Post Creation**: Create new posts with text and images
- **Post Cards**: Beautiful post cards displaying user info, content, images, and engagement metrics
- **Interactions**:
  - Like/unlike posts with visual feedback
  - Comment on posts with threaded discussions
  - Share functionality (placeholder)
- **User Avatars**: Styled user avatars with consistent design
- **Comment Section**: Expandable comment threads with reply and like options
- **Infinite Scroll**: Automatic loading of more posts as you scroll (placeholder implementation)
- **Modern UI**: Clean, modern design using Tailwind CSS

## Components

- `Feed.tsx` - Main feed component with infinite scroll
- `PostCard.tsx` - Individual post card with all interactions
- `CommentSection.tsx` - Comment thread display and creation
- `CreatePost.tsx` - Post creation form with image support
- `UserAvatar.tsx` - Reusable avatar component

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open your browser to the URL shown in the terminal (typically http://localhost:5173)

## Build

```bash
npm run build
```

## Testing

### E2E Tests with Playwright

Run end-to-end tests:

```bash
# Install Playwright browsers (first time only)
npx playwright install

# Run all tests
npm run test:e2e

# Run with UI mode (interactive)
npm run test:e2e:ui

# Run in headed mode (see browser)
npm run test:e2e:headed
```

Test suites include:
- **Post Creation**: Text posts, images, multiple images, form validation
- **Like/Unlike**: Toggle likes, visual feedback, state persistence, multiple posts

See `e2e/README.md` for more details.

## Technologies

- React 18
- TypeScript
- Tailwind CSS
- Vite

## Design Features

- Responsive layout optimized for mobile and desktop
- Smooth animations and transitions
- Modern card-based design
- Intuitive interaction patterns
- Clean typography and spacing
- Visual feedback for all interactions
