const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    page.on('console', msg => console.log('BROWSER CONSOLE:', msg.text()));

    const uri = 'file:///Users/imacslim2015/Desktop/Landing%20Page/Coach%20Perso/index.html';
    await page.goto(uri, { waitUntil: 'load' });

    console.log('Page loaded');
    try {
        const itemBefore = await page.$eval('.faq-item', el => el.className);
        console.log('Before click className:', itemBefore);
        console.log('Before height:', await page.$eval('.faq-item .faq-a', el => el.offsetHeight));

        await page.click('.faq-q');
        await page.waitForTimeout(500); // Wait for transitions

        const itemAfter = await page.$eval('.faq-item', el => el.className);
        console.log('After click className:', itemAfter);
        console.log('After height:', await page.$eval('.faq-item .faq-a', el => el.offsetHeight));
    } catch (err) {
        console.error('Error during click:', err);
    }

    await browser.close();
})();
