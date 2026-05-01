class EcomLoginPage {

  constructor(page) {
    this.page = page;
    this.myAccountBtn = page.getByRole('button', { name: 'My account' });
    this.emailBox = page.getByPlaceholder('E-Mail Address');
    this.passwordBox = page.getByPlaceholder('Password');
    this.submitBtn = page.locator("input[value='Login']");
  }

  async navigateToUrl(url) {
    await this.page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  }

  async clickOnMyAccount() {
    await this.myAccountBtn.click();
  }

  async enterEmailAddress(emailAddress) {
    await this.emailBox.fill(emailAddress);
  }

  async enterPassword(password) {
    await this.passwordBox.fill(password);
  }

  async clickOnnSubmit() {
    await this.submitBtn.click();
  }

  async clickOnSubmit() {
    await this.submitBtn.click();
  }

  // 🔥 Best Practice: Reusable login method
  async login(url, email, password) {
    await this.navigateToUrl(url);
    await this.clickOnMyAccount();
    await this.enterEmailAddress(email);
    await this.enterPassword(password);
    await this.clickOnnSubmit();
  }

}

export { EcomLoginPage };