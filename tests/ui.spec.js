const { test, expect } = require('@playwright/test');

test(
  'Pos_UI_0003 – Clear text functionality',
  async ({ page }) => {
    // Step 1: Open the Swift Translator
    await page.goto('https://swifttranslator.com');

    // Step 2: Type some text into Singlish input
    await page.fill('textarea[placeholder*="Singlish"]', 'mama gedhara yanavaa');

    // Step 3: Wait briefly for translation to appear
    await page.waitForTimeout(1000);

    // Step 4: Click the Clear button
    // (Swift Translator uses a button with text "Clear")
    await page.getByRole('button', { name: /clear/i }).click();

    // Step 5: Verify input field is cleared
    const inputValue = await page.inputValue('textarea[placeholder*="Singlish"]');
    expect(inputValue).toBe('');

    // Step 6: Verify output field is cleared
    const outputValue = await page.inputValue('textarea[placeholder*="Sinhala"]');
    expect(outputValue).toBe('');
  },
  { timeout: 60000 }
);
