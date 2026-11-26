# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Modelslike_POJO\postUsingInterface.spec.ts >> Create Post
- Location: tests\Modelslike_POJO\postUsingInterface.spec.ts:4:5

# Error details

```
TypeError: apiRequestContext.post: Invalid URL
```

# Test source

```ts
  1  | 
  2  | import { test, expect } from '@playwright/test';
  3  | import { Post } from '../../models/Post';
  4  | test('Create Post', async ({ request }) => { 
  5  |  const newPost: Post = { 
  6  | userId: 1,
  7  |   title: 'Playwright API Testing', 
  8  | body: 'Learning Interfaces' 
  9  |        };
> 10 |    const response = await request.post( `${process.env.BASE_URL}/posts`, 
     |                                   ^ TypeError: apiRequestContext.post: Invalid URL
  11 |    { 
  12 |      data: newPost 
  13 |      }
  14 |   ); 
  15 |     expect(response.status()).toBe(201); 
  16 |        const createdPost: Post = await response.json(); 
  17 |         console.log(createdPost); 
  18 |     });
```