import { CommonFunctions } from '../commonFunctions/CommonFunctions.js';

export class LoginPage extends CommonFunctions {

  constructor(page) {
    super(page);
    this.page = page;

    // Locators
    this.usernameInput = 'input[name="name"]';
    this.passwordInput = 'input[name="password"]';
    this.confirmPasswordInput = 'input[name="confirmpassword"]';
    this.loginButton = 'text="LOGIN"';
  }

  async navigate() {
    await this.page.goto('https://www.knowledgeware.in/final.html');
  }

  async login(username, password, confirmPassword) {
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password);
    await this.fill(this.confirmPasswordInput, confirmPassword);
    await this.click(this.loginButton);
  }
}
