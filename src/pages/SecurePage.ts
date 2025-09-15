import {Locator,Page} from '@playwright/test'
import Constants from '../constants';

class SecurePage {
    private readonly page:Page;
    private readonly flashSelector: Locator;

    constructor(page: Page){
        this.page = page
        this.flashSelector = page.locator(Constants.FLASH)
    }

    async getFlashMessageText(): Promise<string|null>{
        return await this.flashSelector.textContent()
    }
}

export default SecurePage;