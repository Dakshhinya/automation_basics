import {Locator, Page} from '@playwright/test'
import Constants from '../constants'
import { ClientLoaderFunctionArgs } from 'react-router-dom'
class LoginPage {
     private page:Page

     private readonly usernameLocator: Locator
     private readonly passwordLocator: Locator
     private readonly loginButtonLocator: Locator
     private readonly flashMessageLocator: Locator


     constructor(page:Page){
        this.page=page
        this.usernameLocator = page.locator(Constants.USERNAME_LOCATOR)
        this.passwordLocator = page.locator(Constants.PASSWORD_LOCATOR)
        this.loginButtonLocator = page.locator(Constants.LOGIN_BUTTON_LOCATOR)

        this.flashMessageLocator = page.locator(Constants.FLASH)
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

     async getFlashMessageText(): Promise<string|null>{
        return await this.flashMessageLocator.textContent()
    }
}

export default LoginPage;

//await expect(this.page).not.toHaveURL(/.*secure/);