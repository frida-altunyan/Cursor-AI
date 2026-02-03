import { test, expect } from '@playwright/test';

test.describe('Like/Unlike Feature', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Wait for the feed to load with posts
    await page.waitForSelector('h1:has-text("Social Feed")');
    await page.waitForTimeout(1000); // Wait for sample posts to load
  });

  test('should display like button on posts', async ({ page }) => {
    // Get the first actual post (not the create form)
    const posts = page.locator('div.bg-white.rounded-xl.shadow-md').filter({ has: page.locator('button:has-text("Like")') });
    const firstPost = posts.first();
    
    // Verify Like button exists
    await expect(firstPost.getByRole('button', { name: /like/i })).toBeVisible();
    
    // Verify Like button has heart icon
    const likeButton = firstPost.getByRole('button', { name: /like/i });
    const heartIcon = likeButton.locator('svg');
    await expect(heartIcon).toBeVisible();
  });

  test('should like a post', async ({ page }) => {
    // Get the first actual post (not create form)
    const posts = page.locator('div.bg-white.rounded-xl.shadow-md').filter({ has: page.locator('button:has-text("Like")') });
    const post = posts.first();
    
    // Click the Like button
    const likeButton = post.getByRole('button', { name: /like/i });
    await likeButton.click();
    
    // Wait for state update
    await page.waitForTimeout(300);
    
    // Verify the like button changes color (becomes red)
    await expect(likeButton).toHaveClass(/text-red-500/);
    
    // Verify heart icon is filled
    const heartIcon = likeButton.locator('svg');
    const fillAttr = await heartIcon.getAttribute('fill');
    expect(fillAttr).toBe('currentColor');
  });

  test('should unlike a post', async ({ page }) => {
    // Get a post
    const posts = page.locator('div.bg-white.rounded-xl.shadow-md').filter({ has: page.locator('button:has-text("Like")') });
    const post = posts.first();
    const likeButton = post.getByRole('button', { name: /like/i });
    
    // First, like the post
    await likeButton.click();
    await page.waitForTimeout(300);
    
    // Verify it's liked (red color)
    await expect(likeButton).toHaveClass(/text-red-500/);
    
    // Click again to unlike
    await likeButton.click();
    await page.waitForTimeout(300);
    
    // Verify the like button is no longer red
    const className = await likeButton.getAttribute('class');
    expect(className).not.toContain('text-red-500');
    expect(className).toContain('text-gray-600');
  });

  test('should toggle like state multiple times', async ({ page }) => {
    const posts = page.locator('div.bg-white.rounded-xl.shadow-md').filter({ has: page.locator('button:has-text("Like")') });
    const post = posts.first();
    const likeButton = post.getByRole('button', { name: /like/i });
    
    // Like
    await likeButton.click();
    await page.waitForTimeout(200);
    await expect(likeButton).toHaveClass(/text-red-500/);
    
    // Unlike
    await likeButton.click();
    await page.waitForTimeout(200);
    await expect(likeButton).toHaveClass(/text-gray-600/);
    
    // Like again
    await likeButton.click();
    await page.waitForTimeout(200);
    await expect(likeButton).toHaveClass(/text-red-500/);
    
    // Unlike again
    await likeButton.click();
    await page.waitForTimeout(200);
    await expect(likeButton).toHaveClass(/text-gray-600/);
  });

  test('should update like count when liking', async ({ page }) => {
    const posts = page.locator('div.bg-white.rounded-xl.shadow-md').filter({ has: page.locator('button:has-text("Like")') });
    const post = posts.first();
    const likeButton = post.getByRole('button', { name: /like/i });
    
    // Like the post
    await likeButton.click();
    await page.waitForTimeout(300);
    
    // Verify like count indicator appears (first one is the engagement stats)
    const likeCountElement = post.locator('span:has-text("❤️")').first();
    await expect(likeCountElement).toBeVisible();
  });

  test('should persist like state when scrolling', async ({ page }) => {
    const posts = page.locator('div.bg-white.rounded-xl.shadow-md').filter({ has: page.locator('button:has-text("Like")') });
    const post = posts.first();
    const likeButton = post.getByRole('button', { name: /like/i });
    
    // Like the post
    await likeButton.click();
    await page.waitForTimeout(300);
    await expect(likeButton).toHaveClass(/text-red-500/);
    
    // Scroll down
    await page.evaluate(() => window.scrollBy(0, 1000));
    await page.waitForTimeout(500);
    
    // Scroll back up
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);
    
    // Verify like state is still active
    await expect(likeButton).toHaveClass(/text-red-500/);
  });

  test('should like multiple posts independently', async ({ page }) => {
    // Get first two posts
    const posts = page.locator('div.bg-white.rounded-xl.shadow-md').filter({ has: page.locator('button:has-text("Like")') });
    const firstPost = posts.nth(0);
    const secondPost = posts.nth(1);
    
    const firstLikeButton = firstPost.getByRole('button', { name: /like/i });
    const secondLikeButton = secondPost.getByRole('button', { name: /like/i });
    
    // Ensure both start in unliked state
    const firstClass = await firstLikeButton.getAttribute('class');
    if (firstClass?.includes('text-red-500')) {
      await firstLikeButton.click();
      await page.waitForTimeout(300);
    }
    const secondClass = await secondLikeButton.getAttribute('class');
    if (secondClass?.includes('text-red-500')) {
      await secondLikeButton.click();
      await page.waitForTimeout(300);
    }
    
    // Now test: Like first post
    await firstLikeButton.click();
    await page.waitForTimeout(300);
    
    // Verify first is liked, second is not
    await expect(firstLikeButton).toHaveClass(/text-red-500/);
    await expect(secondLikeButton).toHaveClass(/text-gray-600/);
    
    // Like second post
    await secondLikeButton.click();
    await page.waitForTimeout(300);
    
    // Verify both are liked
    await expect(firstLikeButton).toHaveClass(/text-red-500/);
    await expect(secondLikeButton).toHaveClass(/text-red-500/);
    
    // Unlike first post
    await firstLikeButton.click();
    await page.waitForTimeout(300);
    
    // Verify first is unliked, second is still liked
    await expect(firstLikeButton).toHaveClass(/text-gray-600/);
    await expect(secondLikeButton).toHaveClass(/text-red-500/);
  });

  test('should like newly created post', async ({ page }) => {
    const postContent = 'Test post for liking';
    
    // Create a new post
    await page.getByPlaceholder("What's on your mind?").fill(postContent);
    await page.getByRole('button', { name: /^post$/i }).click();
    await page.waitForTimeout(1000);
    
    // Get the newly created post
    const newPost = page.locator('div.bg-white.rounded-xl.shadow-md').filter({ hasText: postContent });
    await expect(newPost).toBeVisible();
    
    // Like the new post
    const likeButton = newPost.getByRole('button', { name: /like/i });
    await likeButton.click();
    await page.waitForTimeout(300);
    
    // Verify it's liked
    await expect(likeButton).toHaveClass(/text-red-500/);
  });

  test('should show visual feedback on hover', async ({ page }) => {
    const posts = page.locator('div.bg-white.rounded-xl.shadow-md').filter({ has: page.locator('button:has-text("Like")') });
    const post = posts.first();
    const likeButton = post.getByRole('button', { name: /like/i });
    
    // Hover over like button
    await likeButton.hover();
    
    // Verify hover state (button should have hover:bg-gray-50 class)
    const className = await likeButton.getAttribute('class');
    expect(className).toContain('hover:bg-gray-50');
  });

  test('should handle rapid clicking', async ({ page }) => {
    const posts = page.locator('div.bg-white.rounded-xl.shadow-md').filter({ has: page.locator('button:has-text("Like")') });
    const post = posts.first();
    const likeButton = post.getByRole('button', { name: /like/i });
    
    // Click rapidly 5 times
    for (let i = 0; i < 5; i++) {
      await likeButton.click();
      await page.waitForTimeout(50);
    }
    
    // Wait for final state to settle
    await page.waitForTimeout(300);
    
    // Verify final state is liked (odd number of clicks)
    await expect(likeButton).toHaveClass(/text-red-500/);
  });

  test('should maintain like state across posts with same user', async ({ page }) => {
    // Create a new post
    await page.getByPlaceholder("What's on your mind?").fill('First post');
    await page.getByRole('button', { name: /^post$/i }).click();
    await page.waitForTimeout(1000);
    
    // Like the first post
    const firstPost = page.locator('div.bg-white.rounded-xl.shadow-md').filter({ hasText: 'First post' });
    const firstLikeButton = firstPost.getByRole('button', { name: /like/i });
    await firstLikeButton.click();
    await page.waitForTimeout(300);
    
    // Create another post
    await page.getByPlaceholder("What's on your mind?").fill('Second post');
    await page.getByRole('button', { name: /^post$/i }).click();
    await page.waitForTimeout(1000);
    
    // Verify first post is still liked
    const originalPost = page.locator('div.bg-white.rounded-xl.shadow-md').filter({ hasText: 'First post' });
    const originalLikeButton = originalPost.getByRole('button', { name: /like/i });
    await expect(originalLikeButton).toHaveClass(/text-red-500/);
  });

  test('should display correct like icon states', async ({ page }) => {
    const posts = page.locator('div.bg-white.rounded-xl.shadow-md').filter({ has: page.locator('button:has-text("Like")') });
    const post = posts.first();
    const likeButton = post.getByRole('button', { name: /like/i });
    const heartIcon = likeButton.locator('svg');
    
    // Check initial state and normalize to unliked
    let fillAttr = await heartIcon.getAttribute('fill');
    if (fillAttr === 'currentColor') {
      // If already liked, unlike it first
      await likeButton.click();
      await page.waitForTimeout(300);
      fillAttr = await heartIcon.getAttribute('fill');
    }
    
    // Initial state - outline heart
    expect(fillAttr).toBe('none');
    
    // After like - filled heart
    await likeButton.click();
    await page.waitForTimeout(300);
    fillAttr = await heartIcon.getAttribute('fill');
    expect(fillAttr).toBe('currentColor');
    
    // After unlike - outline heart again
    await likeButton.click();
    await page.waitForTimeout(300);
    fillAttr = await heartIcon.getAttribute('fill');
    expect(fillAttr).toBe('none');
  });
});
