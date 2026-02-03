import { test, expect } from '@playwright/test';

test.describe('Create Post Feature', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Wait for the feed to load
    await page.waitForSelector('h1:has-text("Social Feed")');
  });

  test('should display create post form', async ({ page }) => {
    // Verify create post form is visible
    await expect(page.getByPlaceholder("What's on your mind?")).toBeVisible();
    
    // Verify action buttons are present
    await expect(page.getByRole('button', { name: /photo/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /feeling/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /post/i })).toBeVisible();
  });

  test('should create a new text post', async ({ page }) => {
    const postContent = 'This is my test post created by Playwright!';
    
    // Type in the create post textarea
    await page.getByPlaceholder("What's on your mind?").fill(postContent);
    
    // Click the Post button
    await page.getByRole('button', { name: /^post$/i }).click();
    
    // Wait for the new post to appear
    await page.waitForTimeout(1000);
    
    // Verify the post content is visible in the feed
    await expect(page.getByText(postContent)).toBeVisible();
    
    // Find the post card that contains our content (skip the create post form)
    const newPost = page.locator('div.bg-white.rounded-xl.shadow-md').filter({ hasText: postContent });
    await expect(newPost).toBeVisible();
    
    // Verify the post shows "You" as the author
    await expect(newPost.getByText('You').first()).toBeVisible();
    
    // Verify timestamp shows "Just now"
    await expect(newPost.getByText(/just now/i)).toBeVisible();
  });

  test('should create a post with an image', async ({ page }) => {
    const postContent = 'Check out this amazing image!';
    const imageUrl = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800';
    
    // Fill in post content
    await page.getByPlaceholder("What's on your mind?").fill(postContent);
    
    // Click the Photo button to show image input
    await page.getByRole('button', { name: /photo/i }).click();
    
    // Wait for image URL input to appear
    await expect(page.getByPlaceholder('Enter image URL...')).toBeVisible();
    
    // Enter image URL
    await page.getByPlaceholder('Enter image URL...').fill(imageUrl);
    
    // Click Add button
    await page.getByRole('button', { name: /^add$/i }).click();
    
    // Verify image preview appears
    await expect(page.locator(`img[src="${imageUrl}"]`).first()).toBeVisible();
    
    // Submit the post
    await page.getByRole('button', { name: /^post$/i }).last().click();
    
    // Wait for post to be created
    await page.waitForTimeout(1000);
    
    // Verify the new post contains the text and image
    await expect(page.getByText(postContent)).toBeVisible();
    
    // Find the post that contains our content (it's not the create form)
    const newPost = page.locator('div.bg-white.rounded-xl.shadow-md').filter({ hasText: postContent });
    await expect(newPost.getByText(postContent)).toBeVisible();
    await expect(newPost.locator(`img[src="${imageUrl}"]`)).toBeVisible();
  });

  test('should create a post with multiple images', async ({ page }) => {
    const postContent = 'Multiple images test';
    const imageUrl1 = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800';
    const imageUrl2 = 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800';
    
    // Fill in post content
    await page.getByPlaceholder("What's on your mind?").fill(postContent);
    
    // Add first image
    await page.getByRole('button', { name: /photo/i }).click();
    await page.getByPlaceholder('Enter image URL...').fill(imageUrl1);
    await page.getByRole('button', { name: /^add$/i }).click();
    await page.waitForTimeout(200);
    
    // Add second image
    await page.getByRole('button', { name: /photo/i }).click();
    await page.getByPlaceholder('Enter image URL...').fill(imageUrl2);
    await page.getByRole('button', { name: /^add$/i }).click();
    
    // Verify both images appear in preview
    await expect(page.locator(`img[src="${imageUrl1}"]`).first()).toBeVisible();
    await expect(page.locator(`img[src="${imageUrl2}"]`).first()).toBeVisible();
    
    // Submit the post
    await page.getByRole('button', { name: /^post$/i }).last().click();
    
    // Wait and verify both images in the new post
    await page.waitForTimeout(1000);
    
    // Find the new post by its content
    const newPost = page.locator('div.bg-white.rounded-xl.shadow-md').filter({ hasText: postContent });
    await expect(newPost).toBeVisible();
    await expect(newPost.locator(`img[src="${imageUrl1}"]`)).toBeVisible();
    await expect(newPost.locator(`img[src="${imageUrl2}"]`)).toBeVisible();
  });

  test('should clear form after submitting post', async ({ page }) => {
    const postContent = 'Test post to verify form clears';
    
    // Fill and submit
    await page.getByPlaceholder("What's on your mind?").fill(postContent);
    await page.getByRole('button', { name: /^post$/i }).click();
    
    // Wait for submission
    await page.waitForTimeout(500);
    
    // Verify textarea is cleared
    await expect(page.getByPlaceholder("What's on your mind?")).toHaveValue('');
  });

  test('should cancel image addition', async ({ page }) => {
    // Click Photo button
    await page.getByRole('button', { name: /photo/i }).click();
    
    // Verify image input appears
    await expect(page.getByPlaceholder('Enter image URL...')).toBeVisible();
    
    // Click Cancel button
    await page.getByRole('button', { name: /cancel/i }).click();
    
    // Verify image input is hidden
    await expect(page.getByPlaceholder('Enter image URL...')).not.toBeVisible();
  });

  test('should remove image from preview', async ({ page }) => {
    const imageUrl = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800';
    
    // Add image
    await page.getByRole('button', { name: /photo/i }).click();
    await page.getByPlaceholder('Enter image URL...').fill(imageUrl);
    await page.getByRole('button', { name: /^add$/i }).click();
    
    // Verify image appears
    await expect(page.locator(`img[src="${imageUrl}"]`).first()).toBeVisible();
    
    // Hover over image to reveal remove button
    await page.locator(`img[src="${imageUrl}"]`).first().hover();
    
    // Click remove button (×)
    await page.locator('button:has-text("×")').first().click();
    
    // Wait a moment for removal
    await page.waitForTimeout(200);
    
    // Verify image is removed from preview section
    const createPostSection = page.locator('[class*="bg-white rounded-xl shadow"]').first();
    const imageInPreview = createPostSection.locator(`img[src="${imageUrl}"]`);
    await expect(imageInPreview).not.toBeVisible();
  });

  test('should disable post button when form is empty', async ({ page }) => {
    // Verify Post button is disabled when empty
    const postButton = page.getByRole('button', { name: /^post$/i });
    await expect(postButton).toBeDisabled();
  });

  test('should enable post button when content is entered', async ({ page }) => {
    const postButton = page.getByRole('button', { name: /^post$/i });
    
    // Initially disabled
    await expect(postButton).toBeDisabled();
    
    // Type content
    await page.getByPlaceholder("What's on your mind?").fill('Some content');
    
    // Should be enabled
    await expect(postButton).toBeEnabled();
  });
});
