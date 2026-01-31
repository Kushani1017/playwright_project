const { test, expect } = require('@playwright/test');
const { translate } = require('./utils');

const negativeCases = [
  { id: 'Neg_Fun_0201', text: 'oyage NIC eka scan karala mage email ekata evanna puLuvandha?' },
  { id: 'Neg_Fun_0202', text: 'mee lamayaa nam harima hoDHAyi.' },
  { id: 'Neg_Fun_0203', text: 'mage gedhara langa gasak thiyenavaa.' },
  { id: 'Neg_Fun_0204', text: 'mage laGa inne.' },
  { id: 'Neg_Fun_0205', text: 'eya lassanai kiyalaa hithenavaa.' },
  { id: 'Neg_Fun_0206', text: 'mage yaluva hondatama adareyi.' },
  { id: 'Neg_Fun_0207', text: 'mama kaema kanna oonee.' },
  { id: 'Neg_Fun_0208', text: 'amba gasak langa thiyenavaa.' },
  { id: 'Neg_Fun_0209', text: 'oyaata honda hithak thiyenavaa.' },
  { id: 'Neg_Fun_0210', text: 'thx u.' }
];

// Run all negative test cases
for (const testCase of negativeCases) {
  test(
    `${testCase.id} – Negative input handling`,
    async ({ page }) => {
      // Step 1: Open translator
      await page.goto('https://swifttranslator.com');

      // Step 2: Translate negative input
      const output = await translate(page, testCase.text);

      // Step 3: Negative validation
      // Translator should not crash and should return something
      expect(output).toBeTruthy();
      expect(output.length).toBeGreaterThan(0);

      // Optional: log output for report/debugging
      console.log(`${testCase.id} Output:`, output);
    },
    { timeout: 60000 }
  );
}
