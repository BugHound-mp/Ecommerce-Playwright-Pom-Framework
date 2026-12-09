const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;

    this.email = page.getByRole('textbox', {
      name: 'E-Mail Address',
    });

    this.password = page.getByRole('textbox', {
      name: 'Password',
    });

    this.loginButton = page.getByRole('button', {
      name: 'Login',
    });

    this.myAccountHeading = page.getByRole('heading', {
      name: 'My Account',
    });
  }

  async login(username, password) {
    await this.email.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();

    // Wait until login is successful
    await expect(this.myAccountHeading).toBeVisible({
      timeout: 15000,
    });
  }
}

module.exports = { LoginPage };