import {After, World, ITestCaseHookParameter} from '@cucumber/cucumber';
import {Browser, chromium, Page} from "@playwright/test";
import LoginPage from "../pages/LoginPage";
import SecurePage from '../pages/SecurePage';

class TheInternetWorld extends World {
    browser!: Browser;
    page!: Page;
    loginPage!: LoginPage;
    securePage!: SecurePage;

    async openUrl() {
        this.browser = await chromium.launch({ headless: false })
        const context = await this.browser.newContext();
        await context.tracing.start({
            screenshots: true,
            snapshots: true,
            sources: true
        });
        this.page = await context.newPage();
        this.loginPage = new LoginPage(this.page);
        this.securePage = new SecurePage(this.page);
    }
}
//hook
After(async function (this: TheInternetWorld, scenario: ITestCaseHookParameter) {
    if (this.page) {
        const traceFileName = scenario.pickle.name.replace(/\s+/g, '-').toLowerCase();
        await this.page.context().tracing.stop({ path: `traces/${traceFileName}.zip` });
        await this.page.close();
    }
    if (this.browser) {
        await this.browser.close();
    }
});

export default TheInternetWorld;