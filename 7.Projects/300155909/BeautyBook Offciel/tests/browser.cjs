// Start the API first. Install test dependencies at the project root with npm install.
const { chromium } = require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try {
 const p=await browser.newPage({viewport:{width:1440,height:1100}}), errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.goto(process.env.BASE_URL||'http://127.0.0.1:8000');
 await p.waitForSelector('.salon-card');
 await p.screenshot({path:'desktop-preview.png',fullPage:true});
 await p.locator('[data-save="1"]').click();
 await p.locator('[data-page="saved"]').click();
 await p.waitForSelector('#saved-list .salon-card');
 await p.locator('#saved-list [data-salon="1"]').click();
 await p.locator('[data-service="1"]').click();
 const d=new Date();d.setDate(d.getDate()+2);
 await p.locator('#book-date').fill(d.toISOString().slice(0,10));
 await p.locator('.slot').first().click();
 await p.locator('#continue-booking').click();
 await p.locator('[name=name]').fill('BeautyBook Tester');
 await p.locator('[name=email]').fill('demo@example.com');
 await p.locator('[type=submit]').click();
 await p.waitForSelector('#view-bookings');
 await p.locator('#view-bookings').click();
 await p.waitForSelector('.appointment');
 p.on('dialog',d=>d.accept());
 await p.locator('[data-cancel]').click();
 await p.waitForFunction(()=>document.querySelector('#bookings-list').innerText.includes('Make a little time'));
 await p.locator('[data-page=discover]').click();
 await p.setViewportSize({width:390,height:844});
 await p.screenshot({path:'mobile-web-preview.png',fullPage:true});
 const overflow=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
 if(errors.length||overflow)throw new Error(JSON.stringify({errors,overflow}));
 console.log('PASS: saved places, booking, cancellation, mobile overflow, browser runtime.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
