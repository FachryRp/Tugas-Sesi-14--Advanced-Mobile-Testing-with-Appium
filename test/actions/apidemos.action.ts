import { APIDemosPage } from "../pageobjects/apidemos.page";

export class APIDemosActions {
    async waitForAppBtn() {
        await APIDemosPage.appBtn().waitForDisplayed({ timeout: 5000 });
    }

    async clickAppBtn() {
        await APIDemosPage.appBtn().click();
    }

    async verifyAppBtn() {
        return await APIDemosPage.appBtn().isDisplayed();
    }

    async ClickSearchBtn() {
        await APIDemosPage.searchBtn().click();
    }

    async ClickInvokeSearchBtn() {
        await APIDemosPage.InvokeSearchBtn().click();
    }

    async fillQueryField(query: string) {
        await APIDemosPage.prefillQueryField().setValue(query);
    }

    async fillAppDataField(query: string) {
        await APIDemosPage.appDataField().setValue(query);
    }

    async getQueryFieldValue() {
        return await APIDemosPage.prefillQueryField().getText();
    }

    async getAppDataFieldValue() {
        return await APIDemosPage.appDataField().getText();
    }

    async clickAlertDialogs() {
    await APIDemosPage.alertDialogsBtn().waitForDisplayed({ timeout: 5000 });
    await APIDemosPage.alertDialogsBtn().click();
    }

    async textEntry() {
    await APIDemosPage.textEntryDialogBtn().click();
    }

   async fillName(name: string) {
    await APIDemosPage.namaField().setValue(name);
    }

    async fillPass(pass: string) {
    await APIDemosPage.passField().setValue(pass);
    }

    async getNameValue() {
    return await APIDemosPage.namaField().getAttribute("text");
    }

    async getPassValue() {
    return await APIDemosPage.passField().getAttribute("text");
    }
}