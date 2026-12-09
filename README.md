# The **Ecommerce Playwright POM Framework** is an end-to-end test automation framework developed using **Playwright with JavaScript** 

## Overview

**Object Model (POM)** design pattern.

The framework is designed to automate functional test scenarios for the CloudBerry Store e-commerce application. It focuses on maintainability, reusability, scalability, and reliable test execution.

The framework separates test scripts, page elements, reusable methods, and test data to create a structured and maintainable automation solution.

**Application Under Test:** [https://cloudberrystore.services/](https://cloudberrystore.services/)

## Technology Stack

| Technology              | Purpose                       |
| ----------------------- | ----------------------------- |
| JavaScript              | Programming language          |
| Playwright              | Web automation                |
| Node.js                 | JavaScript runtime            |
| Visual Studio Code      | Development environment       |
| Page Object Model (POM) | Framework design pattern      |
| JSON                    | Test data management          |
| Playwright Test         | Test execution and assertions |
| HTML Reporter           | Test execution reporting      |

## Framework Features

- **Page Object Model (POM):** Separates page locators and reusable actions from test scripts.
- **Reusable Methods:** Common application interactions are maintained in page classes.
- **Cross-Browser Configuration:** Browser projects are configured for Chrome, Firefox, Microsoft Edge, and WebKit.
- **Data-Driven Testing:** Supports external JSON test data.
- **Automatic Screenshots:** Captures screenshots when tests fail.
- **Video Recording:** Retains video recordings for failed tests.
- **Trace Viewer:** Retains execution traces for debugging failures.
- **Assertions:** Uses Playwright's built-in expect assertions.
- **HTML Reporting:** Generates execution reports for test analysis.
- **Configurable Timeouts:** Defines test-level and assertion-level timeouts.
- **Retry Mechanism:** Configured to retry failed tests once.

## Project Structure

```text
ecommerce-playwright-pom-framework/
│
├── pages/
│   ├── HomePage.js
│   ├── LoginPage.js
│   ├── AccountPage.js
│   ├── CategoryPage.js
│   ├── ProductPage.js
│   └── AffiliatePage.js
│
├── tests/
│   ├── TC02_Login.spec.js
│   ├── TC05_AddToWishList.spec.js
│   └── TC06_AddAffiliate.spec.js
│
├── utils/
│   └── CloudBerryStoreTestData.json
│
├── playwright.config.js
├── package.json
├── package-lock.json
├── README.md
└── playwright-report/
```

*Note: Update the structure if your actual project contains additional files or folders.*

## Test Scenarios

The framework currently includes the following test scenarios:

| Test Case ID | Test Scenario    | Description                                                               |
| ------------ | ---------------- | ------------------------------------------------------------------------- |
| TC02         | Login            | Verifies customer login functionality using test data.                    |
| TC05         | Add To Wish List | Verifies that a customer can add a product to the wishlist.               |
| TC06         | Add Affiliate    | Verifies the affiliate registration/information submission functionality. |

### TC02 – Login

- Navigate to the application.
- Open My Account.
- Select Login.
- Enter valid customer credentials.
- Verify successful login by checking the My Account page.

### TC05 – Add To Wish List

- Launch the application.
- Login with valid customer credentials.
- Navigate to Laptops & Notebooks.
- Select the HP LP3065 product.
- Add the product to the wishlist.
- Verify the success notification.

### TC06 – Add Affiliate

- Launch the application.
- Login with valid customer credentials.
- Navigate to the Affiliate section.
- Enter affiliate information.
- Submit the form.
- Verify the success notification.

## Page Object Model Design

The framework follows the Page Object Model design pattern.

Each page class contains:

- Page-specific locators.
- Reusable methods for interacting with web elements.
- Actions that can be called from multiple test cases.

For example:

- `HomePage.js` – Home page navigation and menu interactions.
- `LoginPage.js` – Customer login functionality.
- `AccountPage.js` – Account-related elements.
- `CategoryPage.js` – Product category navigation.
- `ProductPage.js` – Product-related actions, including wishlist functionality.
- `AffiliatePage.js` – Affiliate form interactions and validation.

This approach reduces code duplication and makes maintenance easier.

## Installation and Setup

### Prerequisites

Ensure the following are installed:

- Node.js
- npm
- Visual Studio Code
- Git

### Step 1: Clone the Repository

```bash
git clone <your-github-repository-url>
```

### Step 2: Navigate to the Project Directory

```bash
cd ecommerce-playwright-pom-framework
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Install Playwright Browsers

```bash
npx playwright install
```

## Running Tests

### Run All Tests

```bash
npx playwright test
```

### Run Tests in Chrome

```bash
npx playwright test --project=chrome
```

### Run a Specific Test

```bash
npx playwright test tests/TC02_Login.spec.js
```

### Run Tests in Headed Mode

```bash
npx playwright test --headed
```

### View HTML Report

```bash
npx playwright show-report
```

## Reporting and Debugging

The framework uses Playwright's built-in HTML reporting functionality.

The configuration includes:

- Screenshots captured on test failure.
- Video recordings retained for failed tests.
- Trace files retained for failed tests.
- Automatic retry of failed tests.
- HTML execution reports.

These features help identify failures, inspect browser actions, and troubleshoot automation issues.

## Future Enhancements

- Expand automated test coverage.
- Add additional data-driven test scenarios.
- Integrate the framework with Jenkins for Continuous Integration.
- Enhance test execution and reporting.
- Add more reusable utilities and common methods.



*This project demonstrates practical implementation of web test automation using Playwright, JavaScript, and the Page Object Model design pattern.*
