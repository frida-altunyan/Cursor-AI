# Playwright E2E Tests

This directory contains end-to-end tests for the Social Media Feed application using Playwright.

## Test Suites

### create-post.spec.ts
Tests for post creation functionality:
- Display create post form
- Create text-only posts
- Create posts with single image
- Create posts with multiple images
- Form validation and clearing
- Image preview and removal
- Cancel image addition
- Button states (enabled/disabled)

### like-unlike.spec.ts
Tests for like/unlike functionality:
- Display like buttons
- Like a post
- Unlike a post
- Toggle like state multiple times
- Update like counts
- Persist like state when scrolling
- Like multiple posts independently
- Like newly created posts
- Visual feedback on hover
- Rapid clicking handling
- Maintain like state across multiple posts
- Icon state changes (outline/filled heart)

## Running Tests

### Run all tests (headless)
```bash
npm run test:e2e
```

### Run with UI mode
```bash
npm run test:e2e:ui
```

### Run in headed mode (see browser)
```bash
npm run test:e2e:headed
```

### Run specific test file
```bash
npx playwright test create-post.spec.ts
```

### Run specific test
```bash
npx playwright test -g "should create a new text post"
```

## Test Configuration

Tests are configured in `playwright.config.ts` and run against:
- Chromium
- Firefox
- WebKit
- Mobile Chrome (Pixel 5)
- Mobile Safari (iPhone 12)

The dev server starts automatically before tests run.

## Viewing Test Reports

After running tests, view the HTML report:
```bash
npx playwright show-report
```

## Debugging Tests

Use the Playwright inspector:
```bash
npx playwright test --debug
```

## Test Coverage

The E2E tests cover:
- ✅ Post creation with text
- ✅ Post creation with images
- ✅ Like/unlike functionality
- ✅ UI state management
- ✅ Form validation
- ✅ Visual feedback
- ✅ Multiple interactions
- ✅ State persistence
