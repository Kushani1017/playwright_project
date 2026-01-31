const { test, expect } = require('@playwright/test');
const { translate } = require('./utils');

const positiveCases = [
  { id: 'Pos_Fun_0101', text: 'Api rathnapuree yanavaa.' },
  { id: 'Pos_Fun_0102', text: 'boss kivvaa "heta udheema enna" kiyalaa (urgent).' },
  { id: 'Pos_Fun_0103', text: 'appatasiri, mata eka amathaka unaa ne.' },
  { id: 'Pos_Fun_0104', text: 'Oya aheta maava balanna enavadha?' },
  { id: 'Pos_Fun_0105', text: 'Hodhata ahagena inna.' },
  { id: 'Pos_Fun_0106', text: 'Mama oyaata kaemathi.' },
  { id: 'Pos_Fun_0107', text: 'Mama oyaata kaemathi naee.' },
  { id: 'Pos_Fun_0108', text: 'Magee suba paethum.' },
  { id: 'Pos_Fun_0109', text: 'karuNaakaralaa mata udhav karanna puluvandha?' },
  { id: 'Pos_Fun_0110', text: 'naee, mata eeka karanna puLuvan.' },
  { id: 'Pos_Fun_0111', text: 'karuNaakaralaa mata mee udhavva karanna puluvandha?' },
  { id: 'Pos_Fun_0112', text: 'ooka dhiila palayan.' },
  { id: 'Pos_Fun_0113', text: 'mata godak badagini.' },
  { id: 'Pos_Fun_0114', text: 'Mehe enna.' },
  { id: 'Pos_Fun_0115', text: 'mama heta oyalage gedhara enavaa.' },
  { id: 'Pos_Fun_0116', text: 'mamahetaoyalagegedharayanavaa.' },
  { id: 'Pos_Fun_0117', text: 'baee baee.' },
  { id: 'Pos_Fun_0118', text: 'Eyaa iiyee mehe aavaa.' },
  { id: 'Pos_Fun_0119', text: 'mama dhaen vaeda karanavaa.' },
  { id: 'Pos_Fun_0120', text: 'mama heta enavaa.' },
  { id: 'Pos_Fun_0121', text: 'mama ehema karanne naee.' },
  { id: 'Pos_Fun_0122', text: 'Ov ehema karamu, dhaen bath kaala imu.' },
  { id: 'Pos_Fun_0123', text: 'Mama asaniipa velaa inne, ee nisaa adha enna venne nae, oyalaa yanna.' },
  { id: 'Pos_Fun_0124', text: 'adha 8.30 AM office enna kalin Rs. 2500 withdraw karanna ATM ekata yanna oonee. ee nisaa poddak late veyi.' },
  { id: 'Pos_Fun_0125', text: 'mama adha udhee office yana kota traffic eka thibuna nisaa poddak late unaa. ee nisaa boss gen baenum ahanna unaa.' }
];

// Run all positive test cases
for (const testCase of positiveCases) {
  test(
    `${testCase.id} – Translate positive sentence`,
    async ({ page }) => {
      // Step 1: Open translator
      await page.goto('https://swifttranslator.com');

      // Step 2: Translate
      const output = await translate(page, testCase.text);

      // Step 3: Validate output
      expect(output).toBeTruthy();
      expect(output.length).toBeGreaterThan(0);

      // Optional logging
      console.log(`${testCase.id} Output:`, output);
    },
    { timeout: 60000 }
  );
}
