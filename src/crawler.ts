import { PlaywrightCrawler } from 'crawlee';
import { Actor } from 'apify';
import { ScraperInput, CONFIG, SELECTORS } from './config.js';
import { handleDetailPage } from './handlers/detailHandler.js';

export async function createCrawler(input: ScraperInput) {
    const state = { extractedCount: 0 };
    
    const { chromium } = await import('playwright');
    
    return new PlaywrightCrawler({
        proxyConfiguration: await Actor.createProxyConfiguration(
            input.proxyConfiguration || { useApifyProxy: true, apifyProxyCountry: 'US' }
        ),
        
        maxConcurrency: CONFIG.MAX_CONCURRENCY,
        maxRequestRetries: CONFIG.MAX_RETRIES,
        requestHandlerTimeoutSecs: CONFIG.REQUEST_TIMEOUT / 1000,
        
        browserPoolOptions: {
            useFingerprints: true,
        },
        
        launchContext: {
            launcher: chromium,
            launchOptions: {
                headless: true,
                args: [
                    '--no-sandbox',
                    '--disable-setuid-sandbox',
                    '--disable-dev-shm-usage',
                    '--disable-blink-features=AutomationControlled',
                ],
            },
        },

        requestHandler: async (context: any) => {
            const { request, page, log, enqueueLinks } = context;
            
            if (input.maxItems && state.extractedCount >= input.maxItems) {
                log.info('Max items reached, skipping request.');
                return;
            }

            log.info(`Processing: ${request.url}`);

            const title = await page.title();
            if (title.includes('Attention Required') || title.includes('Just a moment') || title.includes('Cloudflare') || title.includes('PerimeterX')) {
                throw new Error('Blocked by WAF. Retrying...');
            }

            // BuiltIn job detail pages usually look like /job/company-name/job-title/12345
            if (request.userData.label === 'DETAIL' || /\/job\//.test(request.url)) {
                await handleDetailPage(context, input, state);
            } else {
                // Handle search page
                log.info(`Parsing job search page: ${request.url}`);
                
                try {
                    await page.waitForLoadState('networkidle', { timeout: 15000 });
                } catch (e) {
                    log.warning('Network idle timeout on search page.');
                }
                
                // Enqueue detail pages
                const enqueued = await enqueueLinks({
                    selector: SELECTORS.LISTING_LINK,
                    label: 'DETAIL',
                    baseUrl: new URL(request.url).origin
                });
                
                log.info(`Enqueued ${enqueued.processedRequests.length} jobs from search page.`);

                // BuiltIn uses infinite scroll / load more. Let's try to click it a few times if we need more items
                if (!input.maxItems || state.extractedCount + enqueued.processedRequests.length < input.maxItems) {
                    let loadMoreClicks = 0;
                    const maxClicks = input.maxItems ? Math.ceil((input.maxItems - enqueued.processedRequests.length) / 20) : 5; // roughly 20 items per page

                    while (loadMoreClicks < maxClicks) {
                        try {
                            const loadMoreBtn = await page.$(SELECTORS.PAGINATION_NEXT);
                            if (loadMoreBtn) {
                                const isHidden = await loadMoreBtn.isHidden();
                                if (!isHidden) {
                                    log.info(`Clicking Load More (${loadMoreClicks + 1}/${maxClicks})`);
                                    await loadMoreBtn.click();
                                    await page.waitForTimeout(3000); // wait for new items to fetch and render
                                    
                                    // re-enqueue new links
                                    await enqueueLinks({
                                        selector: SELECTORS.LISTING_LINK,
                                        label: 'DETAIL',
                                        baseUrl: new URL(request.url).origin
                                    });
                                    
                                    loadMoreClicks++;
                                } else {
                                    break;
                                }
                            } else {
                                break; // No more button
                            }
                        } catch (e) {
                            break;
                        }
                    }
                }
            }
        },

        failedRequestHandler: async ({ request, log }: any, error: any) => {
            log.error(`Request failed completely: ${request.url}`, {
                error: error.message,
            });
        },
    });
}
