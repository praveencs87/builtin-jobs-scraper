import { Actor } from 'apify';
import { ScraperInput, OutputData, SELECTORS } from '../config.js';

export async function handleDetailPage(
    context: any,
    input: ScraperInput,
    state: { extractedCount: number }
): Promise<void> {
    const { page, request, log } = context;

    log.info(`Extracting job data from: ${request.url}`);

    if (input.maxItems && state.extractedCount >= input.maxItems) {
        log.info('Max items reached. Skipping extraction.');
        return;
    }

    try {
        await page.waitForSelector(SELECTORS.DETAIL_TITLE, { timeout: 15000 });
    } catch (e) {
        log.warning(`Timeout waiting for title on ${request.url}`);
    }

    const jobTitle = await page.locator(SELECTORS.DETAIL_TITLE).first().textContent().catch(() => '') || '';
    const companyName = await page.locator(SELECTORS.DETAIL_COMPANY).first().textContent().catch(() => '') || '';
    const location = await page.locator(SELECTORS.DETAIL_LOCATION).first().textContent().catch(() => '') || '';
    const salaryRange = await page.locator(SELECTORS.DETAIL_SALARY).first().textContent().catch(() => '') || '';
    const jobType = await page.locator(SELECTORS.DETAIL_TYPE).first().textContent().catch(() => '') || '';
    const postedDate = await page.locator(SELECTORS.DETAIL_POSTED).first().textContent().catch(() => '') || '';
    
    // Description can be rich text
    const description = await page.evaluate((selector: string) => {
        const el = document.querySelector(selector);
        return el ? (el as HTMLElement).innerText.trim() : '';
    }, SELECTORS.DETAIL_DESC);

    const data: OutputData = {
        url: request.url,
        jobTitle: jobTitle.replace(/\s+/g, ' ').trim(),
        companyName: companyName.replace(/\s+/g, ' ').trim(),
        location: location.replace(/\s+/g, ' ').trim(),
        salaryRange: salaryRange.replace(/\s+/g, ' ').trim(),
        jobType: jobType.replace(/\s+/g, ' ').trim(),
        description,
        postedDate: postedDate.replace(/\s+/g, ' ').trim(),
        scrapedAt: new Date().toISOString(),
    };

    if (data.jobTitle) {
        await Actor.pushData(data);
        await Actor.charge({ eventName: 'lead-extracted', count: 1 });
        state.extractedCount++;
        log.info(`✅ SAVED: ${data.jobTitle} at ${data.companyName} (${state.extractedCount}/${input.maxItems || 'unlimited'})`);
    } else {
        log.warning(`Failed to extract core data from: ${request.url}`);
    }
}
