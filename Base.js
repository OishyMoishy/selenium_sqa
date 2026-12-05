
import { Builder, Browser, By } from 'selenium-webdriver';

class Base {
    constructor() {
        this.driver = new Builder()
            .forBrowser(Browser.CHROME)
            .build();
        this.registerLink = By.xpath("//a[@class='ico-register' and text()='Register']");
    }

    async browser_open() {
        // Resolve the Promise created in constructor
        this.driver = await this.driver;

        await this.driver.get("https://demowebshop.tricentis.com/");
        await this.driver.findElement(this.registerLink).click();
    }

    async browser_close() {
        await this.driver.quit();
    }
}

const obj = new Base();

await obj.browser_open();


// await obj.browser_close();
