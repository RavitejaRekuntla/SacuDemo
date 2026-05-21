exports.LoginPage =class LoginPage {

    constructor(page) {
        
        this.page = page;
        this.username = page.locator('#user-name');
        this.password = page.locator('#password');
        this.loginButton = page.locator('#login-button');
        this.loginSuccessMessage = page.locator("//div[@class='app_logo']");
        this.loginErrorMessage = page.locator('[data-test="error"]')
        
    }
    async gotoURL(){
 
        await this.page.goto('https://www.saucedemo.com/');
    }
    async enterUsername(username) {
        await this.username.fill(username);
    }
    async enterPassword(password) {
        await this.password.fill(password);
    }
    async login(username, password) {
       
        await this.page.locator('#user-name').fill(username);
        await this.page.locator('#password').fill(password);
        await this.page.locator('#login-button').click();
    }
    async verifyLoginSuccess() {

        await this.loginSuccessMessage;
    }

    async verifyLoginError() {
        await this.loginErrorMessage;
}
}