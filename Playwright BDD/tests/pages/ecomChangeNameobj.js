export class EcomChangePage {
  constructor(page) {
    this.page = page;
    this.editAccount = page.getByRole('link', { name: 'Edit your account information' });
    this.FirstName_box = page.getByPlaceholder('First Name');
    this.LastName_box = page.getByPlaceholder('Last Name');
    this.continue_btn = page.locator("input[value='Continue']");
    this.success_Message = page.getByText("Success: Your account has been successfully updated.");
  }

  async clickOnEditMyAccount() {
    await this.editAccount.click();
  }

  async changeFirstName(firstName) {
    await this.FirstName_box.clear();
    await this.FirstName_box.fill(firstName);
  }

  async changeLastName(lastName) {
    await this.LastName_box.clear();
    await this.LastName_box.fill(lastName);
  }

  async clickOnContinueButton() {
    await this.continue_btn.click();
  }

  async verifySuccessMessage() {
    await this.success_Message.waitFor({ state: 'visible' });
    return await this.success_Message.isVisible();
  }
}
