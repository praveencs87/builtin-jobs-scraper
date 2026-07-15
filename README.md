# BuiltIn Jobs Scraper

**Scrape tech jobs, startup roles, and salary ranges from BuiltIn regional hubs (e.g. BuiltIn NYC, Austin, Chicago).**

The BuiltIn Jobs Scraper is designed for recruitment agencies, HR tech platforms, and talent intelligence teams to extract comprehensive job postings from the US tech and startup ecosystem.

## What can this Crawler do?

- ✅ **Extract Job Postings** - Job title, company name, and location.
- ✅ **Salary Intelligence** - Extract estimated or posted salary ranges to monitor market compensation.
- ✅ **Job Details** - Retrieve the full job description and job type (e.g., Remote, Hybrid, Full-time).
- ✅ **Export formats** - JSON, CSV, Excel, HTML.

## Why scrape BuiltIn?

BuiltIn is a unique job board specifically tailored for startups, tech companies, and remote tech work. Scraping it helps you:

- 🎯 **Recruitment & Sourcing** - Aggregate high-quality tech roles to build your own specialized job board or agency pipeline.
- 📊 **Talent Intelligence** - Analyze which companies are hiring aggressively in specific US tech hubs.
- 📍 **Compensation Research** - Monitor salary bands for engineering, product, and marketing roles across different cities.

## What data can you extract?

| Data Field | Description | Example |
|------------|-------------|---------|
| **url** | Link to the job | "https://builtinnyc.com/job/engineering/..." |
| **jobTitle** | Job title | "Senior Full Stack Engineer" |
| **companyName**| Hiring company | "Stripe" |
| **location** | Job location | "New York City, NY / Remote" |
| **salaryRange**| Salary band | "$150,000 — $200,000" |
| **jobType** | Type of work | "Full-Time" |
| **postedDate** | Date posted | "2 days ago" |
| **description**| Full job text | "We are looking for an experienced..." |

## How to use

1. **Click "Try for free"** to start.
2. **Enter your input** - Provide BuiltIn search URLs (e.g. `https://builtinnyc.com/jobs`).
3. **Configure options** - Set the maximum number of jobs to extract.
4. **Proxy Settings** - **IMPORTANT:** Apify Datacenter proxies (US Region) are highly recommended.
5. **Start the scraper** - Click Start.

## Cost to scrape

This actor operates on a Pay-Per-Event (PPE) model:
- You pay **$0.05 per 1,000 runs** (Start event).
- You pay **$2.00 per 1,000 jobs** extracted.

## Is it legal?

Yes, scraping publicly available job postings is generally legal for public data. Ensure you respect rate limits and terms of service.

---

**License**: Apache-2.0 | **Version**: 1.0
