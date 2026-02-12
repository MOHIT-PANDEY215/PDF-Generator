import { chromium } from "playwright";
import type { Browser, Page } from "playwright";

let browser: Browser;
let page: Page;

browser = await chromium.launch();
page = await browser.newPage();


export async function getBrowser() {
  if (!browser) {
    browser = await chromium.launch({
      headless: true,
    })
  }
  return browser
}

export async function htmlToPdf(html: string): Promise<Buffer> {
  const browser = await getBrowser()
  const page = await browser.newPage()

  await page.setContent(html, {
    waitUntil: "load",
  })

  const pdfBuffer = await page.pdf({
    format: "A4",
    printBackground: true,
    margin: {
      top: "20mm",
      bottom: "20mm",
      left: "20mm",
      right: "20mm",
    },
  })

  await page.close()
  return pdfBuffer
}
