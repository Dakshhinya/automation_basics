import { setWorldConstructor, Given, When, Then} from "@cucumber/cucumber"
import {expect} from '@playwright/test'
import TheInternetWorld  from "../models/TheInternetWorld";

setWorldConstructor(TheInternetWorld);

Given("I am at the login page", async function (this: TheInternetWorld){
    await this.openUrl();
    await this.loginPage.navigate();
})

When ("I enter the username as {string} and password as {string}", async function (this:TheInternetWorld, username:string, password:string){
    await this.loginPage.fillDetails(username, password)
})

When("I click the login button", async function(this: TheInternetWorld){
    await this.loginPage.clickLoginButton();
})

Then("I should be redirected to secure area with flash message {string}", async function(this:TheInternetWorld, flashMessage:string){
    const uiMessage = await this.securePage.getFlashMessageText()
    expect(uiMessage).toContain(flashMessage)
})


Then("I should not be redirected to secure area with flash message {string}", async function(this:TheInternetWorld, flashMessage:string){
    const uiMessage = await this.loginPage.getFlashMessageText()
    expect(uiMessage).toContain(flashMessage)

    await expect(this.page).not.toHaveURL(/.*secure/);
})

