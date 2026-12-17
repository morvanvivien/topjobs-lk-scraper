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
