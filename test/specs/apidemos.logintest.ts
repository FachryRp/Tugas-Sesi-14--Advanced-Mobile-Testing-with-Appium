import { APIDemosActions } from "../actions/apidemos.action";

const apiDemosAction = new APIDemosActions();
let fillNama: string;
let fillPass: string;
let fillText: string;

describe("ApiDemos", async () => {
    before(async function() {
        fillNama = "FachryRp";
        fillPass = "Fachry215";
    })

    beforeEach(async function() {
        await driver.relaunchActiveApp();
        fillText = this.currentTest?.title as string
    })

    afterEach(async function() {
        if (this.currentTest?.state === "failed") {
            await driver.takeScreenshot();
            await driver.saveScreenshot(`./screenshots/${this.currentTest.title}.png`);
        }
    })

    after(async function() {
        await driver.terminateApp('io.appium.android.apis');
    })

    it("@TC001 - First Scenario", async () => {
        await apiDemosAction.waitForAppBtn();
        await apiDemosAction.clickAppBtn();
        await apiDemosAction.clickAlertDialogs();
        await apiDemosAction.textEntry();
        await apiDemosAction.fillName(fillNama);
        await apiDemosAction.fillPass(fillPass);

        expect(await apiDemosAction.getNameValue()).toEqual(fillNama);
        expect(await apiDemosAction.getPassValue()).toBeTruthy();
    });

    it("@TC002 - Second Scenario", async () => {
        await apiDemosAction.waitForAppBtn();
        await apiDemosAction.clickAppBtn();
        await apiDemosAction.clickAlertDialogs();
        await apiDemosAction.textEntry();
        await apiDemosAction.fillName(fillNama);
        await apiDemosAction.fillPass(fillPass);

        expect(await apiDemosAction.getNameValue()).toEqual(fillNama);
        expect(await apiDemosAction.getPassValue()).toBeTruthy();
    });

    it("@TC003 - Third Scenario", async () => {
        await apiDemosAction.waitForAppBtn();
        await apiDemosAction.clickAppBtn();
        await apiDemosAction.clickAlertDialogs();
        await apiDemosAction.textEntry();
        await apiDemosAction.fillName(fillNama);
        await apiDemosAction.fillPass(fillPass);

        expect(await apiDemosAction.getNameValue()).toEqual(fillNama);
        expect(await apiDemosAction.getPassValue()).toBeTruthy();
    });
});