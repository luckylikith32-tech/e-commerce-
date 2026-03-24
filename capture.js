const puppeteer = require('puppeteer');
const path = require('path');

const outDir = 'C:\\Users\\wwwko\\.gemini\\antigravity\\brain\\8d88f3fe-0eb5-43b6-b7be-f20fb394c15d';

(async () => {
    console.log('Starting puppeteer...');
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    
    await page.setViewport({ width: 1280, height: 800 });
    
    // 1. Login Page
    console.log('Navigating to Login...');
    await page.goto('http://localhost:3000/login.html', { waitUntil: 'networkidle0' });
    await page.screenshot({ path: path.join(outDir, 'loginpage.png') });
    console.log('Saved Login Page');

    // Login as Buyer
    const mockBuyer = { id: "123", username: "TestBuyer", role: "buyer" };
    await page.evaluate((userStr) => {
        localStorage.setItem('lumina_user', userStr);
    }, JSON.stringify(mockBuyer));
    
    // 2. Home Page
    console.log('Navigating to Home...');
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
    await page.screenshot({ path: path.join(outDir, 'homepage.png') });
    console.log('Saved Home Page');

    // 3. Output Page (Cart opened)
    console.log('Opening Cart...');
    await page.evaluate(() => {
        const cartIcon = document.getElementById('cart-icon');
        if(cartIcon) cartIcon.click();
    });
    // Wait for the CSS transition of cart sliding in
    await new Promise(r => setTimeout(r, 1000));
    await page.screenshot({ path: path.join(outDir, 'outputpage.png') });
    console.log('Saved Output Page');
    
    // Login as Seller
    const mockSeller = { id: "456", username: "TestSeller", role: "seller" };
    await page.evaluate((userStr) => {
        localStorage.setItem('lumina_user', userStr);
    }, JSON.stringify(mockSeller));
    
    // 4. Main Module (Seller)
    console.log('Navigating to Main Module...');
    await page.goto('http://localhost:3000/seller.html', { waitUntil: 'networkidle0' });
    await page.screenshot({ path: path.join(outDir, 'mainmodule.png') });
    console.log('Saved Main Module');
    
    await browser.close();
    console.log('All screenshots saved!');
})();
