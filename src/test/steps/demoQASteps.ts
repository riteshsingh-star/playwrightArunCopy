/* import { Given, When, Then, setDefaultTimeout } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { fixture } from "../../support/pageFixture";
import DemoQA from "../../pages/demoQAPage";
import * as configuration from "../../helper/Commonconfig/configuration.json";

setDefaultTimeout(configuration.defaultTimeOut);

let demoQAPage: DemoQA;

Given('User navigates to the application', async function () {
    console.log('process.env.BASEURL is ' + process.env.BASEURL);
    const url = process.env.BASEURL;
    if (!url) {
        throw new Error("BASEURL is undefined. Check your .env file and dotenv.config()");
    }

    fixture.logger.info(`Navigating to the application at URL: ${url}`);
    await fixture.page.goto(url);  // fixture.page must already be initialized in Before hook
    fixture.logger.info("Application navigation complete.");

    demoQAPage = new DemoQA(fixture.page);
});

When('User enter "{first_name}" into the First Name fields', async function (first_name: string) {
    fixture.logger.info('Clicking the login button.');
    await demoQAPage.clickOnFirstName(first_name);
    fixture.logger.info('Login button clicked.');
});

When('User enter "{last_name}" into the First Name fields', async function (last_name: string) {
    fixture.logger.info('Clicking the login button.');
    await demoQAPage.clickOnFirstName(last_name);
    fixture.logger.info('Login button clicked.');
});
 */