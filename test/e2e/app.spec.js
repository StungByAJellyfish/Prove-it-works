import express from "express";
import { expect } from "chai";
import path from "path";
import { chromium } from "playwright";

const app = express();
app.use(express.static(path.join(process.cwd(), "dist")));
app.use(express.static(path.join(process.cwd(), "public")));

const url = "http://localhost:3000";

describe("End to End Tests", function () {
    this.timeout(10000);

    let httpServer = null;
    let browser = null;
    let page = null;

    before(async () => {
        httpServer = app.listen(3000);
        browser = await chromium.launch();
    });

    beforeEach(async () => {
        page = await browser.newPage();
        await page.goto(url);
    });

    afterEach(async () => {
        await page.close();
    });

    after(async () => {
        await browser.close();
        httpServer.close();
    });

    it('should contain a <h1> element for the page title', async () => {
        await page.waitForSelector('h1', { timeout: 2000 });
        const header = await page.locator("h1").textContent();
        expect(header).to.not.be.null;
        expect(header).to.equal("Mortgage Calculator");
    });

    it('should have a calculate button', async () => {
        await page.waitForSelector('#calculate', { timeout: 2000 });
        const button = await page.locator("#calculate").textContent();
        expect(button).to.not.be.null;
        expect(button).to.equal("Calculate");
    });

    it('should have a dropdown menu for period', async () => {
        await page.waitForSelector('select[name="period"]', { timeout: 2000 });
        const dropdown = await page.locator('select[name="period"]').textContent();
        expect(dropdown).to.not.be.null;
    });

    it('should have monthly and quarterly period options', async () => {
        await page.waitForSelector('select[name="period"]', { timeout: 2000 });
        const options = await page.locator('select[name="period"] option').allTextContents();
        expect(options).to.include.members(["Monthly", "Quarterly"]);
    });

    it('should have an input field for principal', async () => {
        await page.waitForSelector('input[name="principal"]', { timeout: 2000 });
        const input = await page.locator('input[name="principal"]').count();
        expect(input).to.equal(1);
    });

    it('should have an input field for interest rate', async () => {
        await page.waitForSelector('input[name="interestRate"]', { timeout: 2000 });
        const input = await page.locator('input[name="interestRate"]').count();
        expect(input).to.equal(1);
    });

    it('should have an input field for loan term', async () => {
        await page.waitForSelector('input[name="loanTerm"]', { timeout: 2000 });
        const input = await page.locator('input[name="loanTerm"]').count();
        expect(input).to.equal(1);
    });

    it("should correctly calculate mortgage", async () => {
      await page.fill("input[name=principal]", "300000");
      await page.fill("input[name=interestRate]", "3.75");
      await page.fill("input[name=loanTerm]", "30");
      await page.selectOption("select[name=period]", "12");
      await page.click("button#calculate");
      await page.waitForSelector("#output", { timeout: 4000 });
      const outputText = await page.locator("#output").textContent();
      expect(outputText.trim()).to.equal("$1389.35");
    }).timeout(6500);
});