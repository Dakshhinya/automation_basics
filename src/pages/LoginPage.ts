import {Locator, Page} from '@playwright/test'
import Constants from '../constants'
class LoginPage {
     private page:Page

     private readonly usernameLocator: Locator
     private readonly passwordLocator: Locator
     private readonly loginButtonLocator: Locator


     constructor(page:Page){
        this.page=page
        this.usernameLocator = page.locator(Constants.USERNAME_LOCATOR)
        this.passwordLocator = page.locator(Constants.PASSWORD_LOCATOR)
        this.loginButtonLocator = page.locator(Constants.LOGIN_BUTTON_LOCATOR)
     }

     async navigate(){
        return await this.page.goto(Constants.URL)
     }

     async fillDetails(username:string, password:string){
        await this.usernameLocator.fill(username);
        await this.passwordLocator.fill(password);
     }

     async clickLoginButton(){
        await this.loginButtonLocator.click();
     }
}

export default LoginPage;