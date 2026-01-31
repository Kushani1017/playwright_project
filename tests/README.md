Swift Translator – Playwright Automation Testing##

Project Overview

This project contains automated end-to-end UI and functional test cases for the Swift Translator web application using Playwright.

The automation suite validates:

  Singlish to Sinhala translation functionality

  Positive translation scenarios

  Negative input handling

  UI behaviour (Clear button functionality)

  System stability and response validation

  Technologies Used
Technology	        Purpose
Playwright	        End-to-End automation testing
JavaScript (Node.js)	Test scripting
Swift Translator	System Under Test
Playwright Test Runner	Execution & reporting

  Project Structure

Project Structure

D:\ITPM_Project\PlAYWRIGHT\
├─ tests\
│  ├─ positive.spec.js
│  ├─ negative.spec.js
│  ├─ ui.spec.js
├─ utils.js
├─ package.json
├─ playwright.config.js
├─ README.md


  Prerequisites

Make sure you have installed:

 Node.js (v16 or later recommended)
 npm or yarn
 Playwright


Installation Guide
1  Clone the Repository
git clone <repository-url>
cd <repository-folder>

2 Install Dependencies
npm install

3 Install Playwright Browsers
npx playwright install

 Running Tests
Run All Tests
npx playwright test

Run Tests in UI Mode
npx playwright test --ui

Run Specific Test File
npx playwright test tests/positiveTests.spec.js

Run Tests in Headed Mode
npx playwright test --headed


 Test Scenarios

Positive Functional Test Cases

These tests verify correct translation of valid Singlish inputs.

Sample Scenarios:

  Sentence translations

  Informal Singlish usage

  Mixed character inputs

  Continuous word inputs

  Real-life conversation phrases

Example Test Data:
{ id: 'Pos_Fun_0101', text: 'Api rathnapuree yanavaa.' }
{ id: 'Pos_Fun_0106', text: 'Mama oyaata kaemathi.' }

Validation:

 Translator returns output
 Output is not empty
 System remains responsive


Negative Functional Test Cases

These tests validate system behaviour with unexpected or weak inputs.

Sample Scenarios:

Irrelevant content
Minimal text
Non-translation focused inputs
Short casual text

Example:
{ id: 'Neg_Fun_0201', text: 'oyage NIC eka scan karala mage email ekata evanna puLuvandha?' }
{ id: 'Neg_Fun_0210', text: 'thx u.' }

Validation:

Application does not crash
Translator returns safe output

 UI Test Cases
Clear Text Functionality

Validates:

Input textarea clearing
Output textarea clearing
Button interaction behavior


 Utility Functions
translate(page, text)

This reusable helper function:

Inputs Singlish text
Waits for translated Sinhala output
Returns translated result

async function translate(page, text)

Key Features:

Uses Playwright locators
Implements polling mechanism
Waits up to 60 seconds for output

 Application Under Test
Swift Translator
 https://swifttranslator.com

Reporting

Generate Playwright HTML report:
        npx playwright show-report


















