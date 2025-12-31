import { expect, Page } from "@playwright/test";
import PlaywrightWrapper from "../helper/wrapper/PlaywrightWrappers";


export default class DemoQA {
    private base: PlaywrightWrapper;

    constructor(private page: Page) {
        this.base = new PlaywrightWrapper(page);
    }

    async clickOnFirstName(first_name: string) {

    }

    async enterLast_Name(last_name: string) {

    }

    async enterEmailId(emailId:string){

    }

    async enterGender(gender:string){

    }

    async enterMobileNumber(mobileNumber:string){

    }

    async enterDob(day:string, month:string, year:string){

    }

    async enterSubject(subject:string){

    }

    async enterHobbies(hobbies:string){

    }

    async enterAddress(address:string){

    }

    async enterState(state:string){

    }

    async enterCity(city:string){

    }

    

}