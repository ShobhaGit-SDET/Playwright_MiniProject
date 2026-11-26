# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: getresource.spec.ts >> JSONPlaceholder - Posts Resource >> GET /posts/:id - should handle non-existent post
- Location: tests\getresource.spec.ts:40:7

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 404
```

# Test source

```ts
  1   | /**
  2   |  * API Test - Get Single Post Resource
  3   |  * Tests fetching a post from JSONPlaceholder API
  4   |  */
  5   | 
  6   | import { test, expect } from '@playwright/test';
  7   | 
  8   | test.describe('JSONPlaceholder - Posts Resource', () => {
  9   |   const API_BASE_URL = 'http://jsonplaceholder.typicode.com';
  10  |   const POST_ID = 1;
  11  | 
  12  |   test('GET /posts/:id - should fetch a single post successfully', async ({ request }) => {
  13  |     // Fetch the post from the API
  14  |     const response = await request.get(`${API_BASE_URL}/posts/${POST_ID}`);
  15  | 
  16  |     // Verify the response status
  17  |     expect(response.status()).toBe(200);
  18  |     expect(response.ok()).toBe(true);
  19  | 
  20  |     // Parse the response JSON
  21  |     const post = await response.json();
  22  | 
  23  |     // Verify the post structure
  24  |     expect(post).toHaveProperty('userId');
  25  |     expect(post).toHaveProperty('id');
  26  |     expect(post).toHaveProperty('title');
  27  |     expect(post).toHaveProperty('body');
  28  | 
  29  |     // Verify the content
  30  |     expect(post.id).toBe(POST_ID);
  31  |     expect(post.userId).toBe(1);
  32  |     expect(typeof post.title).toBe('string');
  33  |     expect(typeof post.body).toBe('string');
  34  |     expect(post.title.length).toBeGreaterThan(0);
  35  |     expect(post.body.length).toBeGreaterThan(0);
  36  | 
  37  |     console.log('✓ Post fetched successfully:', post);
  38  |   });
  39  | 
  40  |   test('GET /posts/:id - should handle non-existent post', async ({ request }) => {
  41  |     const response = await request.get(`${API_BASE_URL}/posts/99999`);
  42  | 
  43  |     // JSONPlaceholder returns 200 with empty object for non-existent IDs
> 44  |     expect(response.status()).toBe(200);
      |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  45  | 
  46  |     const post = await response.json();
  47  |     console.log('Response for non-existent post:', post);
  48  |   });
  49  | 
  50  |   test('GET /posts/:id - should validate response headers', async ({ request }) => {
  51  |     const response = await request.get(`${API_BASE_URL}/posts/${POST_ID}`);
  52  | 
  53  |     // Verify content type
  54  |     expect(response.headers()['content-type']).toContain('application/json');
  55  |   });
  56  | 
  57  |   test('GET /posts/:id - should fetch multiple posts', async ({ request }) => {
  58  |     const postIds = [1, 2, 3];
  59  |     
  60  |     for (const id of postIds) {
  61  |       const response = await request.get(`${API_BASE_URL}/posts/${id}`);
  62  |       expect(response.status()).toBe(200);
  63  | 
  64  |       const post = await response.json();
  65  |       expect(post.id).toBe(id);
  66  |       expect(post).toHaveProperty('title');
  67  |       expect(post).toHaveProperty('body');
  68  |     }
  69  | 
  70  |     console.log('✓ All posts fetched successfully');
  71  |   });
  72  | 
  73  |   test('GET /posts?userId=1 - should fetch posts filtered by userId', async ({ request }) => {
  74  |     const response = await request.get(`${API_BASE_URL}/posts?userId=1`);
  75  | 
  76  |     expect(response.status()).toBe(200);
  77  | 
  78  |     const posts = await response.json();
  79  |     expect(Array.isArray(posts)).toBe(true);
  80  |     expect(posts.length).toBeGreaterThan(0);
  81  | 
  82  |     // Verify all posts belong to user 1
  83  |     posts.forEach((post: any) => {
  84  |       expect(post.userId).toBe(1);
  85  |     });
  86  | 
  87  |     console.log(`✓ Found ${posts.length} posts for userId=1`);
  88  |   });
  89  | 
  90  |   test('GET /posts - should fetch all posts', async ({ request }) => {
  91  |     const response = await request.get(`${API_BASE_URL}/posts`);
  92  | 
  93  |     expect(response.status()).toBe(200);
  94  | 
  95  |     const posts = await response.json();
  96  |     expect(Array.isArray(posts)).toBe(true);
  97  |     expect(posts.length).toBe(100); // JSONPlaceholder has 100 posts
  98  | 
  99  |     // Verify structure of first post
  100 |     const firstPost = posts[0];
  101 |     expect(firstPost).toHaveProperty('userId');
  102 |     expect(firstPost).toHaveProperty('id');
  103 |     expect(firstPost).toHaveProperty('title');
  104 |     expect(firstPost).toHaveProperty('body');
  105 | 
  106 |     console.log(`✓ Fetched all ${posts.length} posts`);
  107 |   });
  108 | });
  109 | 
  110 | // Advanced test using async/await with proper typing
  111 | interface Post {
  112 |   userId: number;
  113 |   id: number;
  114 |   title: string;
  115 |   body: string;
  116 | }
  117 | 
  118 | test.describe('JSONPlaceholder - Advanced Post Tests', () => {
  119 |   const API_BASE_URL = 'http://jsonplaceholder.typicode.com';
  120 | 
  121 |   test('should fetch and validate post with TypeScript types', async ({ request }) => {
  122 |     const response = await request.get(`${API_BASE_URL}/posts/1`);
  123 | 
  124 |     expect(response.status()).toBe(200);
  125 | 
  126 |     const post: Post = await response.json();
  127 | 
  128 |     // Type-safe assertions
  129 |     expect(post.id).toBe(1);
  130 |     expect(post.userId).toBeGreaterThan(0);
  131 |     expect(post.title).toBeTruthy();
  132 |     expect(post.body).toBeTruthy();
  133 | 
  134 |     console.log('✓ TypeScript-based test passed');
  135 |     console.log('Post Data:');
  136 |     console.log(`  ID: ${post.id}`);
  137 |     console.log(`  User ID: ${post.userId}`);
  138 |     console.log(`  Title: ${post.title}`);
  139 |     console.log(`  Body: ${post.body.substring(0, 50)}...`);
  140 |   });
  141 | 
  142 |   test('should measure response time', async ({ request }) => {
  143 |     const startTime = Date.now();
  144 |     
```