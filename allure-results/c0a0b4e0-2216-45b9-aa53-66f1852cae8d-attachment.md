# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Day_2.spec.js >> Launch
- Location: tests\Day_2.spec.js:3:1

# Error details

```
ReferenceError: Console is not defined
```

# Test source

```ts
  1  | import {test} from '@playwright/test'
  2  | 
  3  | test('Launch', async({page}) => {
  4  |     //await page.goto("")
> 5  |     Console.log("senthilkumar") //I used this line for the git conflict
     |     ^ ReferenceError: Console is not defined
  6  | 
  7  | })
  8  | 
  9  | // I edited from the VS code  new code  edited from the branch edited to revert
  10 | 
```