# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Modelslike_POJO\Validate_fields.spec.ts >> Validate Post Details
- Location: tests\Modelslike_POJO\Validate_fields.spec.ts:6:5

# Error details

```
TypeError: apiRequestContext.get: Invalid URL
```

# Test source

```ts
  1  | 
  2  | import { test, expect } from '@playwright/test';
  3  | 
  4  | import { Post } from '../../models/Post';
  5  | 
  6  | test('Validate Post Details', async ({ request }) => {
  7  | 
> 8  |     const response = await request.get(`${process.env.BASE_URL}/posts/1`);
     |                                    ^ TypeError: apiRequestContext.get: Invalid URL
  9  |     const post: Post = await response.json();
  10 |     console.log(post);
  11 |     expect(post.userId).toBe(1);
  12 |     expect(post.title.length).toBeGreaterThan(0);
  13 |     expect(post.body.length).toBeGreaterThan(0);
  14 | }); 
```