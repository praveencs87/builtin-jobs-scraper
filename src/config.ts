export interface ScraperInput {
    startUrls: Array<{ url: string }>;
    maxItems?: number;
    proxyConfiguration?: {
        useApifyProxy?: boolean;
        apifyProxyGroups?: string[];
        apifyProxyCountry?: string;
    };
}

export interface OutputData {
    url: string;
    jobTitle: string;
    companyName: string;
    location: string;
    salaryRange: string;
    jobType: string;
    description: string;
    postedDate: string;
    scrapedAt: string;
}

export const SELECTORS = {
    LISTING_LINK: 'a.job-row[href*="/job/"], a[data-id="job-card"][href*="/job/"]',
    DETAIL_TITLE: 'h1.job-title, h1',
    DETAIL_COMPANY: '.company-title, .company-name, [data-id="company-name"]',
    DETAIL_LOCATION: '.job-location, [data-id="job-location"]',
    DETAIL_SALARY: '.job-salary, .salary-range, [data-id="job-salary"]',
    DETAIL_TYPE: '.job-type, [data-id="job-type"]',
    DETAIL_DESC: '.job-description, [data-id="job-description"]',
    DETAIL_POSTED: '.posted-date, [data-id="posted-date"]',
    PAGINATION_NEXT: 'a.next-page, button:contains("Load More"), [aria-label="Next Page"]'
};

export const CONFIG = {
    MAX_RETRIES: 3,
    REQUEST_TIMEOUT: 60000,
    MAX_CONCURRENCY: 3,
};
