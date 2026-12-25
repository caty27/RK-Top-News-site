# Bharat News Monitor · भारत समाचार (collector)

India-wide headlines in Hindi, Punjabi and English, tagged by state and topic, with duplicate stories merged.
This **private** repository holds the code. The **public** repository only serves the finished website.

```
cron-job.org ──> collect.yml (this repo) ──> collector.py ──> news.json
                                                    └──> gh-pages branch of the public repo ──> GitHub Pages
```

## Layout

| Path | Purpose |
|---|---|
| `collector.py` | Fetches feeds, merges duplicates, scores stories, writes `news.json` |
| `web/` | The website (one page, service worker, manifest, icons) |
| `.github/workflows/collect.yml` | Collects and publishes |
| `.github/workflows/check.yml` | Runs the tests on every push |
| `tests/` | Unit tests |

## Setup

1. **Public repo** `rk1-tech/RK-Top-News-site`: create it with a README.
2. **Token:** GitHub → Settings → Developer settings → Fine-grained tokens. Give access to the public repo only,
   with *Contents: Read and write*.
3. **This repo:** Settings → Secrets and variables → Actions → new secret `PUBLIC_REPO_TOKEN`.
4. **First run:** Actions → collect-india-news → Run workflow.
5. **Website:** public repo → Settings → Pages → Deploy from a branch → `gh-pages` / root.

## Timer

Updates run every 3 hours from 4:00 AM to 10:00 PM IST, plus a final one at 11:00 PM.
Setup steps: [CRON_GUIDE.md](CRON_GUIDE.md).

## Run locally

```bash
pip install -r requirements.txt
python collector.py --out web/news.json
python -m http.server -d web 8000     # open http://localhost:8000
python -m unittest discover -s tests
```

Delete `web/news.json` before committing.

## Security

Never commit tokens. Keep them only in Actions secrets and in cron-job.org.
