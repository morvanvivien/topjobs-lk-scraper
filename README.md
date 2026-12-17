# How to Scrape TopJobs.lk: Sri Lanka Job Vacancies with Employer, Town, Closing Date, Internships, Part-Time and Overseas Jobs (TopJobs API)

> **Run it now, no code: [topjobs-lk-jobs-scraper on the Apify Store](https://apify.com/bibian/topjobs-lk-jobs-scraper)** &nbsp;|&nbsp; $0.002 per job vacancy ($2.00 per 1,000) &nbsp;|&nbsp; no login, no browser, no proxy to set up

TopJobs scraper: jobs in Sri Lanka (vacancies from topjobs.lk) with employer, town, functional area, opening and closing dates, internships, part-time, overseas, NGO and government vacancies, as JSON, CSV or Excel, with no login. [TopJobs](https://www.topjobs.lk/) is the classic Sri Lankan job board: according to the Actor's documentation it listed about 5,100 open vacancies on 11 December 2026 (the counter of the site said 5,547). The site shows its vacancies as pages of a list, not as a file you can download. This guide shows how to export them as a clean dataset instead of writing a scraper: one row per vacancy with the employer, the town, the functional area, the opening and closing dates, the link to the advertisement and, for internships, part-time, overseas, NGO, government and walk-in jobs, the list of the site it belongs to. It filters by keyword, town, functional area, contract type, special list and publication date, or reads any search address copied from the site. It uses a free-to-try Apify Actor, from the console or from code, with nothing to configure.

Searches this page answers: TopJobs scraper, TopJobs API, topjobs.lk scraper, Sri Lanka jobs dataset, Sri Lankan job vacancies data, how to scrape TopJobs, jobs in Colombo data, internships in Sri Lanka, part-time jobs in Sri Lanka, overseas jobs for Sri Lankans, government jobs in Sri Lanka, NGO jobs in Sri Lanka, monitor new Sri Lankan jobs daily.

## What you get from the TopJobs scraper

- **Filter like on the site, or paste a search.** Type keywords (`accountant`, `driver`, `software engineer`) and a town (`Colombo`, `Kandy`, `Galle`, `Nugegoda`), pick functional areas (the 30 of the site), a contract type, a special list and a publication window, or paste the address of any search on topjobs.lk (`https://www.topjobs.lk/applicant/vacancybyfunctionalarea.jsp?FA=SDQ&jst=OPEN`). Several keywords in one run are read in turn and merged without duplicates, and several towns can be listed. With nothing typed in, the run reads the newest vacancies of the whole site.
- **The special lists of the site as fields.** TopJobs offers internships, part-time, overseas ("Foreign"), NGO, government and walk-in vacancies only as separate pages. Here each row says which list it belongs to: `employmentType` (`internship`, `part_time`...), `isOverseas` with the `country` of the job, `employerType` (`government`, `ngo`) and `isWalkIn`.
- **Details on request.** With **Include descriptions and details** the Actor opens the page of each advertisement and adds the province (`region`), the work mode and contract labels, the employer's website and logo, the apply link and the kind of advertisement (`adFormat`). It costs one more request per vacancy.
- **A daily watch that charges only for what is new.** Tick `onlyNew`, set `publishedWithin` and schedule the Actor: each run delivers, and bills, only the vacancies no earlier run of that search delivered.
- **No contact data.** Phone numbers, e-mail addresses and the names of contact persons are removed from the texts, and an employer named like a private person is left out. Only job vacancies are collected: never CVs or candidates.

Export the dataset as JSON, CSV or Excel, or read it through the Apify API. A real sample (the first five vacancies of a live run on 17 December 2026, 00:38 UTC, no personal data) is in [`sample-output.json`](sample-output.json). It comes from the input of `examples/run.js`: accountant vacancies in Colombo, with details.

## Output fields

The unified job fields (the same names as the other job scrapers in this series, following schema.org `JobPosting`) come first; the TopJobs fields come after them.

| Field | What it is |
|---|---|
| `id`, `sourceId`, `source` | Stable identifier (`topjobs.lk:<job reference>`), the job reference on the site, and `topjobs.lk`; the same from one run to the next |
| `url`, `title` | The public page of the advertisement and its title as the employer published it (a trailing `(3)` is the number of posts wanted) |
| `companyName`, `confidentialCompany` | The employer; `companyName` is `null` with `confidentialCompany: true` when the site hides it ("Company Name Withheld") or when it is named like a private person |
| `locationLabel`, `city`, `towns`, `country` | The place column as the site writes it (`Colombo 3`), the first town, every town when the vacancy is open in several, and `LK` (or the country of an overseas job) |
| `region` | The province (`Western`), read on the advertisement page: only with details on |
| `remote` | `remote` or `hybrid` (words of the title, or the label of the page), `onsite` (label of the page, details on) or `unknown` |
| `employmentType` | `full_time`, `part_time`, `internship`, `contract`, `temporary`, `freelance`, `apprenticeship` or `unknown` |
| `datePosted`, `validThrough` | Opening and closing dates as plain days (`2026-12-16`): the site gives no time of day |
| `industry` | The functional area, when the vacancy was found through an area filter |
| `description`, `summary` | The text of the advertisement (details on, only when the advertisement has text) and the employer's one-line summary when it says something |
| `employerType`, `isOverseas`, `isWalkIn` | `government`, `ngo` or `null`; whether the vacancy is on the "Foreign" list; whether it is on the walk-in interview list |
| `companyWebsite`, `companyLogoUrl`, `applicationUrl`, `adFormat` | Details on only: the employer's website and logo, the link to the employer's own application page, and `image`, `pdf`, `text` or `empty`, the kind of advertisement the page holds |
| `salaryMin`, `salaryMax`, `salaryCurrency`, `salaryPeriod` | TopJobs has no salary field: filled (`LKR`) only when the title or the employer's summary writes a rupee amount |
| `searchUrl`, `scrapedAt` | The pasted address the vacancy came from, and the extraction time |
| `companyUrl`, `experienceLevel`, `skills`, `postalCode` | Part of the common schema; TopJobs does not publish them, so they stay empty |

Five real rows from the test run (accountant vacancies in Colombo, details on):

| Title | Employer | Town | Work mode | Contract | Opens | Closes |
|---|---|---|---|---|---|---|
| Assistant Accountant | The One Rehab & Healthcare | Colombo | onsite | full time | 2026-12-16 | 2026-12-30 |
| Assistant Accountant | Venturecorp (Pvt) Ltd | Colombo | onsite | full time | 2026-12-16 | 2026-12-30 |
| Accountant | Travel Ready Tours (Pvt) Ltd | Colombo 3 | onsite | full time | 2026-12-16 | 2026-12-30 |
| Accountant cum Administration Executive | Intelligent Image Management Lanka (Pvt) Ltd | Colombo 10 | remote | full time | 2026-12-16 | 2026-12-30 |
| Management Accountant (Manager Category)-Colombo (CA, CIMA, or ACCA) Qualified (1) | Konnect Net Pvt Ltd | Colombo | onsite | full time | 2026-12-16 | 2026-12-19 |

The fourth row is `remote` because the advertisement page carries a "Remote" label (its title has no such word). The fifth row is the only one of the five with an employer website (`http://www.konnecting.lk`), a logo and a `description`: the employer's one-line summary.

## Use cases

- **Watch the Sri Lankan job market.** Who is hiring, in which town and functional area, how many vacancies a category holds, newest first.
- **Feed a job alert or an aggregator.** A stable `id`, `datePosted`, `validThrough` and the advertisement page (`url`) on every row, and `onlyNew` so each scheduled run only pays for fresh vacancies.
- **Find overseas jobs for Sri Lankans.** The site's "Foreign" list gives vacancies abroad, with `isOverseas` and the `country` of the job.
- **Find internships and part-time jobs.** The site's own lists, with `employmentType` set on every row.
- **Follow NGO and government employers.** `employerType` marks them, and the special list filter keeps only them.
- **Copy a search from the site.** Search on topjobs.lk, copy the address bar into **Search URLs** and get what the page lists.

## Input

| Field | What it does |
|---|---|
| `searchUrls` | Search pages of TopJobs, for example `https://www.topjobs.lk/applicant/vacancybyfunctionalarea.jsp?FA=SDQ&jst=OPEN` (`FA` is a functional area, `txtKeyWord` the words typed, `chkForeign`, `chkNGO`, `chkGovt`, `chkInternship`, `chkParttime`, `chkWalkin` the special lists). The page number is ignored: the Actor reads every page itself, newest first. A filter the Actor does not apply is named in the run log. |
| `keywords` | Words of the title, employer or advertisement: `accountant`, `driver`, `software engineer`. Several searches at once: separate them with a comma. Next to a functional area the site ignores the words, so the Actor checks them on the title, employer and summary of each vacancy. |
| `location` | Keeps the vacancies whose place contains the text, as TopJobs writes it: `Colombo`, `Kandy`, `Galle`, `Nugegoda`. A province (`Western`) only matches when details are on. Several: separate them with a comma. Empty means the whole country. |
| `categories` | The 30 functional areas of the site, as three-letter codes: `SDQ` (IT-Sware/DB/QA/Web/Graphics/GIS), `HNS` (IT-HWare/Networks/Systems), `ACA` (Accounting/Auditing/Finance), `BAF` (Banking & Finance/Insurance), `SMM` (Sales/Marketing/Merchandising), `HRF` (Hotel/Restaurant/Hospitality)... Any of the chosen areas matches. |
| `employmentTypes` | `full_time`, `part_time`, `internship`, `contract`, `temporary`, `freelance`. Part-time and internships are the site's own lists; the others are recognised from the title and, with details on, from the contract label of the page. |
| `specialLists` | `overseas`, `ngo`, `government`, `walk_in`. Any of the chosen lists matches. |
| `publishedWithin` | `any`, `1` (last 24 hours), `3`, `7`, `14` or `30` days. Applies to pasted addresses too. |
| `maxItems` | The run stops once this many vacancies are saved (default 50, at most 50,000). |
| `onlyNew` | For scheduled runs: skip vacancies an earlier run of this same search already delivered. The memory is a key-value store in your own Apify account. |
| `includeDescriptions` | Off by default: open the page of each advertisement for the province, the labels, the employer website, the apply link and the text. It costs one more request per vacancy. |

The fields make a search of their own when you fill them in next to a pasted address; they do not narrow it (except the town, the contract type, the special lists and `publishedWithin`, which always apply). Leave everything empty to read the newest vacancies of the whole site.

Ready-to-copy inputs. The first one was run on the Apify cloud on 17 December 2026 (00:38 UTC, with `maxItems` at 10, 1 GB of memory): it is the input of `examples/run.js` and `examples/run.py`. The other two come from the Actor's documentation and were not run for this guide.

Accountant vacancies in Colombo, with details. The test returned 10 vacancies in 22 seconds (the Python example, started 90 seconds later, returned the same 10 in 19 seconds), at $0.0225 at the free-plan price (one start event and 10 vacancies). All 10 titles carried the word "accountant", all 10 were in Colombo (six different place labels, from `Colombo` to `Colombo 10`), from 9 named employers and 1 hidden one, all `full_time`, 9 `onsite` and 1 `remote`, opened on 15 or 16 December and closing between 18 and 30 December. The Actor peaked at 78 MB of memory.

```json
{
  "keywords": "accountant",
  "location": "Colombo",
  "includeDescriptions": true,
  "maxItems": 100
}
```

A daily alert for overseas jobs, charged only for what is new:

```json
{
  "specialLists": ["overseas"],
  "publishedWithin": "3",
  "onlyNew": true
}
```

A search pasted from the site, in two parts (the IT area, then a keyword search):

```json
{
  "searchUrls": [
    "https://www.topjobs.lk/applicant/vacancybyfunctionalarea.jsp?FA=SDQ&jst=OPEN",
    "https://www.topjobs.lk/applicant/vacancybyfunctionalarea.jsp?FA=&jst=OPEN&sQut=&txtKeyWord=accountant&chkGovt=&chkParttime=&chkWalkin=&chkNGO=&chkForeign=&chkInternship="
  ],
  "maxItems": 500
}
```

## Three ways to use it

### 1. Apify console, no code

1. Open [the Actor page](https://apify.com/bibian/topjobs-lk-jobs-scraper) and click **Try for free** (a free Apify account is enough). The form is already filled with the search of the IT functional area and 50 vacancies.
2. Add keywords, a town, functional areas, a contract type or a special list, or paste a TopJobs search address, then click **Start**.
3. When the run finishes, open the **Output** tab, then **Export** as CSV, Excel or JSON.
4. For a daily watch, open **Schedules**, create a daily schedule for the Actor, and tick **Only new results** with **Published within** set in the input.

### 2. Apify API with JavaScript

Nothing to install: Node 18 or later has `fetch`.

```bash
export APIFY_TOKEN="your token from Apify console, Settings, Integrations"
node examples/run.js
```

```js
// Minimal example: run the topjobs-lk-jobs-scraper Actor on the Apify API and print five job vacancies.
// Usage: APIFY_TOKEN=... node run.js   (Node 18 or later, no dependency: it uses the built-in fetch)
const token = process.env.APIFY_TOKEN;
if (!token) {
    console.error('Set the APIFY_TOKEN environment variable first.');
    process.exit(1);
}

const API = 'https://api.apify.com/v2';
const ACTOR = 'bibian~topjobs-lk-jobs-scraper'; // the API writes owner~name
const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };

// Accountant vacancies in Colombo, with the details read on the page of each advertisement (province, work mode, contract label, apply link). Ten vacancies keep this test short and cheap: raise maxItems for a real export.
const input = {
    keywords: 'accountant',
    location: 'Colombo',
    includeDescriptions: true,
    maxItems: 10,
};

async function api(path, options = {}) {
    const response = await fetch(`${API}${path}`, { headers, ...options });
    if (!response.ok) {
        throw new Error(`Apify API answered ${response.status} for ${path}: ${(await response.text()).slice(0, 200)}`);
    }
    return response.json();
}

async function main() {
    // 1024 MB is plenty: the Actor opens no browser. Each GB of run memory is one start event.
    let { data: run } = await api(`/acts/${ACTOR}/runs?memory=1024`, { method: 'POST', body: JSON.stringify(input) });
    console.log(`Run ${run.id} started`);

    // The API holds each of these requests for up to 60 seconds while the run is going.
    const finished = ['SUCCEEDED', 'FAILED', 'ABORTED', 'TIMED-OUT'];
    while (!finished.includes(run.status)) {
        ({ data: run } = await api(`/actor-runs/${run.id}?waitForFinish=60`));
    }
    if (run.status !== 'SUCCEEDED') {
        throw new Error(`Run ${run.id} ended with status ${run.status}`);
    }

    const jobs = await api(`/datasets/${run.defaultDatasetId}/items?clean=true&limit=5`);
    console.log(`${jobs.length} vacancies`);
    for (const job of jobs) {
        // companyName is null when the site hides the employer ("Company Name Withheld"). Dates are plain days: the site gives no time of day.
        console.log(`${job.title} | ${job.companyName ?? 'employer hidden'} | ${job.locationLabel ?? 'place not stated'} | ${job.employmentType} | opens ${job.datePosted ?? 'date not stated'} | closes ${job.validThrough ?? 'date not stated'} | ad format ${job.adFormat ?? 'not read'}`);
    }
}

main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});
```

The same file is [`examples/run.js`](examples/run.js). If you prefer a client library, the official `apify-client` package does the start and the wait in one call.

### 3. Apify API with Python

```bash
pip install requests
export APIFY_TOKEN="your token from Apify console, Settings, Integrations"
python examples/run.py
```

```python
"""Minimal example: run the topjobs-lk-jobs-scraper Actor on the Apify API and print five job vacancies.

Usage: APIFY_TOKEN=... python run.py   (pip install requests)
"""
import os
import sys

import requests

token = os.environ.get("APIFY_TOKEN")
if not token:
    sys.exit("Set the APIFY_TOKEN environment variable first.")

API = "https://api.apify.com/v2"
ACTOR = "bibian~topjobs-lk-jobs-scraper"  # the API writes owner~name
HEADERS = {"Authorization": f"Bearer {token}"}

# Titles and employers can carry accents or other non-ASCII characters that the Windows console code page may not print: write UTF-8.
sys.stdout.reconfigure(encoding="utf-8")

# Accountant vacancies in Colombo, with the details read on the page of each advertisement (province, work mode, contract label, apply link). Ten vacancies keep this test short and cheap: raise maxItems for a real export.
run_input = {
    "keywords": "accountant",
    "location": "Colombo",
    "includeDescriptions": True,
    "maxItems": 10,
}


def api(path, **kwargs):
    response = requests.request(headers=HEADERS, url=f"{API}{path}", timeout=90, **kwargs)
    response.raise_for_status()
    return response.json()


# 1024 MB is plenty: the Actor opens no browser. Each GB of run memory is one start event.
run = api(f"/acts/{ACTOR}/runs?memory=1024", method="POST", json=run_input)["data"]
print(f"Run {run['id']} started")

# The API holds each of these requests for up to 60 seconds while the run is going.
while run["status"] not in ("SUCCEEDED", "FAILED", "ABORTED", "TIMED-OUT"):
    run = api(f"/actor-runs/{run['id']}?waitForFinish=60", method="GET")["data"]
if run["status"] != "SUCCEEDED":
    sys.exit(f"Run {run['id']} ended with status {run['status']}")

jobs = api(f"/datasets/{run['defaultDatasetId']}/items?clean=true&limit=5", method="GET")
print(f"{len(jobs)} vacancies")
for job in jobs:
    # companyName is None when the site hides the employer ("Company Name Withheld"). Dates are plain days: the site gives no time of day.
    print(f"{job['title']} | {job.get('companyName') or 'employer hidden'} | {job.get('locationLabel') or 'place not stated'} | {job.get('employmentType')} | opens {job.get('datePosted') or 'date not stated'} | closes {job.get('validThrough') or 'date not stated'} | ad format {job.get('adFormat') or 'not read'}")
```

The same file is [`examples/run.py`](examples/run.py). Never put your token in the code: read it from the `APIFY_TOKEN` environment variable as above. On Windows, the file switches the console output to UTF-8, because titles and employer names can carry characters that the default code page may not print.

## Pricing

Pay per result: **$0.002 per job vacancy** ($2.00 per 1,000 vacancies), plus a start fee of $0.0025 per GB of run memory, with no monthly subscription. These are the free-plan prices; the higher paid Apify plans get lower ones (the price list the API returned goes down to $0.0016 per vacancy, $1.60 per 1,000, and $0.002 per GB; the Store page shows the one for your plan). Platform usage is part of that price. A run that saves 100 vacancies costs about $0.20 plus the start fee. The Actor's default memory is 4 GB, which counts four start events ($0.01) when you start it from the console without changing it; the API examples above ask for 1 GB, one start event, and the test runs peaked at 78 MB, because the Actor opens no browser. Apify's free plan includes monthly credits, enough to try it. Prices are those the Apify API returned when this guide was written (17 December 2026); the [Store page](https://apify.com/bibian/topjobs-lk-jobs-scraper) is the reference.

## Limits and honest notes

- **Most advertisements are pictures.** TopJobs employers upload their press advertisement as an image: the Actor's documentation says all 75 it opened on 11 December 2026 were, and all 10 rows of the test above say `adFormat: "image"`. The Actor never reads pictures and never tries to recognise their text, so `description` is empty on those rows (one of the 10 had the employer's one-line summary instead). What the site publishes as data, and what you get, is the title, employer, town, dates, special lists and the apply link.
- **No salary field.** TopJobs publishes none: `salaryMin` and `salaryMax` are filled only when the title or the summary writes a rupee amount. None of the 10 test rows had one.
- **Employers can be hidden.** "Company Name Withheld" becomes `companyName: null` with `confidentialCompany: true`: 1 of the 10 test rows. An employer named like a private person is left out the same way.
- **The contract and the work mode are defaults.** The Actor's documentation says the site marks vacancies "Full Time, Permanent, Onsite" by default: `employmentType` is `full_time` unless the vacancy is on the part-time or internship list, the title says otherwise ("Contract", "Fixed term", "Temporary", "Freelance") or, with details on, the page label says so. The same goes for `remote`. All 10 test rows were `full_time`.
- **`region` needs details, and is not always there.** It comes from the advertisement page: 9 of the 10 test rows had it (`Western`), one did not, even with details on. `applicationUrl` was empty on all 10 rows, and only one employer gave a website and a logo.
- **Search by words follows the site.** The site matches any of the words in the title, the employer and the text it keeps for each advertisement, so check a few results; the functional area, the town, the contract and the special lists are exact. In the test all 10 titles contained the word.
- **Newest first, until the closing date.** Vacancies are listed by job reference, newest first, and stay on the site until their closing date (usually two weeks). The Actor's documentation counts 5,084 rows on 11 December 2026.
- **Speed.** The site answers about 900 vacancies per request at one request per second. With details on, the Actor opens one more page per vacancy: 10 vacancies took 19 to 22 seconds in the two tests. The Actor's documentation gives about 12 seconds for 50 vacancies without details.
- **Polite by design.** At most one request per second, public pages only; the Actor never opens the CV, candidate or login pages.
- **Contacts.** Phone numbers, e-mail addresses, personal links and contact persons that an employer writes in a text are removed on a best-effort basis. The five rows of the sample were checked by hand and by pattern, and hold none.
- **Credit.** TopJobs is a site of its own operator. The `url` field is the link to the advertisement on the site.
- This is an unofficial tool, not affiliated with TopJobs. Check the site's terms and the laws that apply to your use of the data.

## FAQ

**Do I need an account, cookies or a proxy?**
No. The Actor reads publicly visible vacancies, with no login.

**Can I scrape a single search I made on the site?**
Yes: paste the address of the results page (`vacancybyfunctionalarea.jsp?...`) into `searchUrls`. The Actor reads every page itself, newest first.

**Why is `description` empty on most rows?**
Because the advertisement is a picture (see above). Where the employer typed text, it is there, and the employer's one-line summary comes with it when it says something.

**Why is a field empty?**
`companyUrl`, `experienceLevel`, `skills` and `postalCode` do not exist on TopJobs. `region`, `companyWebsite`, `companyLogoUrl`, `applicationUrl` and `adFormat` need **Include descriptions and details**, and some employers give no website or logo.

**How do I get only overseas, NGO, government, part-time or internship vacancies?**
Use `specialLists` for overseas, NGO, government and walk-in interviews, and `employmentTypes` for part-time and internship: they are the site's own lists.

**How do I get only new vacancies every day?**
Set `publishedWithin` to a short window, tick `onlyNew` and schedule the Actor daily. Each run delivers, and charges, only what no earlier run of the same search already delivered.

**Can I contact the employer through the data?**
No contact person, e-mail address or phone number is collected. Open the advertisement `url`, or `applicationUrl` when the employer gave one, to apply.

**Does it return candidates or CVs?**
Never. Only the public job vacancies are read.

**Which formats can I export?**
JSON, CSV, Excel, XML, HTML table or RSS, from the dataset page or through the API, or integrations such as Google Sheets, webhooks and Zapier.

## Related Actors

- [Merojob Scraper: Nepal Jobs, No Login](https://apify.com/bibian/merojob-jobs-scraper): job vacancies from Merojob, a major Nepal job board, with employer, city, salary in NPR when shown, level, categories, skills, dates and full text.
- [BDJobs Scraper: Bangladesh Jobs, No Login](https://apify.com/bibian/bdjobs-jobs-scraper): job vacancies and circulars from bdjobs.com, Bangladesh's largest job board, with employer, district, salary in taka, contract type, work from home, category and full text.
- [Rozee.pk Scraper: Pakistan Jobs, No Login](https://apify.com/bibian/rozee-jobs-scraper): jobs in Pakistan from Rozee, the country's job board, with employer, city, salary in PKR, skills, experience and full text.

## Feedback

Need another site, filter or field? Open an issue in the Issues tab of the Actor on Apify and say what you need: requests are read, and the most asked ones are built next.
