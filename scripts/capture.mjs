import { chromium } from 'playwright';
import { mkdir, mkdtemp, rm, stat } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

const sites = [
  ['blooms', 'https://bloomsflower.in/'],
  ['rana-real-estate', 'https://ranarealestate.net/'],
  ['areeba-fashion', 'https://areebafashion.com/'],
  ['jasfit', 'https://jasfit.pk/'],
  ['cma-coach-shala', 'https://cmacoachshala.com/'],
  ['gori-murti-kala-kendra', 'https://goriharishmurti.in/'],
  ['atpl-medical', 'https://atplmedicalequipments.com/'],
  ['astro', 'https://astrogaurav.in/'],
  ['vrind', 'https://vrindluxurycottage.com/'],
];
const work = resolve('public/work');
const tempRoot = resolve('tmp');
await mkdir(work, { recursive: true });
await mkdir(tempRoot, { recursive: true });
const recordings = await mkdtemp(resolve(tempRoot, 'capture-'));
let browser;
try {
  const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
  browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
} catch (error) {
  for (const [slug] of sites) console.error(`FAILED ${slug}: browser unavailable`);
  console.error(error.message);
  process.exitCode = 1;
}
if (browser) {
  for (const [slug, url] of sites) {
    let shotContext;
    let videoContext;
    try {
      shotContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await shotContext.newPage();
      await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
      await page.screenshot({ path: resolve(work, `${slug}.jpg`), type: 'jpeg', quality: 82 });
      await shotContext.close();
      shotContext = undefined;

      videoContext = await browser.newContext({ viewport: { width: 1280, height: 800 }, recordVideo: { dir: recordings, size: { width: 1280, height: 800 } } });
      const videoPage = await videoContext.newPage();
      const video = videoPage.video();
      await videoPage.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
      await videoPage.waitForTimeout(700);
      for (let step = 0; step < 30; step++) { await videoPage.mouse.wheel(0, 100); await videoPage.waitForTimeout(160); }
      await videoPage.waitForTimeout(500);
      await videoContext.close();
      videoContext = undefined;
      if (!video) throw new Error('Video recording was not created');
      await video.saveAs(resolve(work, `${slug}.webm`));
      await video.delete();
      if ((await stat(resolve(work, `${slug}.webm`))).size > 2_000_000) console.warn(`NOTE ${slug}: video exceeds 2 MB`);
      console.log(`OK ${slug}`);
    } catch (error) {
      console.error(`FAILED ${slug}: ${error.message.split('\n')[0]}`);
      process.exitCode = 1;
    } finally {
      await shotContext?.close().catch(() => {});
      await videoContext?.close().catch(() => {});
    }
  }
  await browser.close();
}
if (dirname(recordings) === tempRoot) await rm(recordings, { recursive: true, force: true });
