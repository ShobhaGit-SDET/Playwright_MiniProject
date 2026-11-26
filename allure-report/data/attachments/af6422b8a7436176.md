# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Windows.spec.ts >> Handle new Tab
- Location: tests\Windows.spec.ts:3:5

# Error details

```
Error: expect(page).toHaveTitle(expected) failed

Expected pattern: /demoqa/i
Received string:  "demosite"
Timeout: 5000ms

Call log:
  - Expect "toHaveTitle" with timeout 5000ms
    13 × unexpected value "demosite"

```

```yaml
- banner:
  - link:
    - /url: https://demoqa.com
    - img
- img
- text: Elements
- img
- list:
  - listitem:
    - link "Text Box":
      - /url: /text-box
      - img
      - text: Text Box
  - listitem:
    - link "Check Box":
      - /url: /checkbox
      - img
      - text: Check Box
  - listitem:
    - link "Radio Button":
      - /url: /radio-button
      - img
      - text: Radio Button
  - listitem:
    - link "Web Tables":
      - /url: /webtables
      - img
      - text: Web Tables
  - listitem:
    - link "Buttons":
      - /url: /buttons
      - img
      - text: Buttons
  - listitem:
    - link "Links":
      - /url: /links
      - img
      - text: Links
  - listitem:
    - link "Broken Links - Images":
      - /url: /broken
      - img
      - text: Broken Links - Images
  - listitem:
    - link "Upload and Download":
      - /url: /upload-download
      - img
      - text: Upload and Download
  - listitem:
    - link "Dynamic Properties":
      - /url: /dynamic-properties
      - img
      - text: Dynamic Properties
- img
- text: Forms
- img
- img
- text: Alerts, Frame & Windows
- img
- img
- text: Widgets
- img
- img
- text: Interactions
- img
- img
- text: Book Store Application
- img
- heading "Links" [level=1]
- heading "Following links will open new tab" [level=5]:
  - strong: Following links will open new tab
- paragraph:
  - link "Home":
    - /url: https://demoqa.com
- paragraph:
  - link "Home0VVQk":
    - /url: https://demoqa.com
- heading "Following links will send an api call" [level=5]:
  - strong: Following links will send an api call
- paragraph:
  - link "Created":
    - /url: "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
- paragraph:
  - link "No Content":
    - /url: "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
- paragraph:
  - link "Moved":
    - /url: "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
- paragraph:
  - link "Bad Request":
    - /url: "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
- paragraph:
  - link "Unauthorized":
    - /url: "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
- paragraph:
  - link "Forbidden":
    - /url: "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
- paragraph:
  - link "Not Found":
    - /url: "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
- contentinfo: © 2013-2026 TOOLSQA.COM | ALL RIGHTS RESERVED.
```

```
Error: page.waitForTimeout: Test ended.
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test';
  2  | 
  3  | test('Handle new Tab', async ({ context , page }) => {
  4  |   // Set URL and navigate
  5  |   const url = "https://demoqa.com/links";
  6  |   await page.goto(url);
  7  |   await page.setViewportSize({ width: 1024, height: 768 });
  8  |   await page.waitForTimeout(3000);
  9  |   expect(page).toHaveTitle(/demoqa/i);
  10 | 
  11 |   const [newTab] = await Promise.all([
  12 |   context.waitForEvent('page'),
  13 |   page.click("#simpleLink") ]);
  14 | 
  15 |   newTab.waitForLoadState();
  16 |   console.log("new tab Url:" , newTab.url());
  17 | 
  18 |   expect(newTab.url()).toContain('demoqa.com');
  19 | 
> 20 |   await page.waitForTimeout(3000);
     |              ^ Error: page.waitForTimeout: Test ended.
  21 | 
  22 |   //await newTab.close();
  23 | 
  24 |   await page.bringToFront();
  25 | 
  26 |   await page.close();
  27 | });
```