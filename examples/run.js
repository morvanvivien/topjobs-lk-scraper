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
