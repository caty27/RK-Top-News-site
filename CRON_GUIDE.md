# Timer setup (cron-job.org)

**Times (IST), every day:** 04:00, 07:00, 10:00, 13:00, 16:00, 19:00, 22:00 and 23:00.
Three-hour steps from 4 AM reach 10 PM; the 11 PM run is added as the last update of the day.

## 1. Create a GitHub token
GitHub → Settings → Developer settings → Personal access tokens → **Fine-grained tokens** → Generate new token.

- Name: `cron-trigger`
- Repository access: **Only select repositories** → your **private** repo
- Permissions → Repository permissions → **Actions: Read and write**

Copy the token now (GitHub shows it only once). Note its expiry date.

## 2. Create the job
Sign in at cron-job.org → **Create cronjob**.

| Field | Value |
|---|---|
| Title | Bharat News |
| URL | `https://api.github.com/repos/OWNER/PRIVATE_REPO/actions/workflows/collect.yml/dispatches` |
| Time zone | `Asia/Kolkata` |
| Schedule | Custom, crontab `0 4,7,10,13,16,19,22,23 * * *` |

Replace `OWNER/PRIVATE_REPO` with your own names. If there is no crontab box, choose every day and month,
hours 4, 7, 10, 13, 16, 19, 22, 23 and minute 0.

In the **Advanced** section:

| Field | Value |
|---|---|
| Request method | `POST` |
| Header | `Authorization` : `Bearer YOUR_TOKEN` |
| Header | `Accept` : `application/vnd.github+json` |
| Header | `Content-Type` : `application/json` |
| Request body | `{"ref":"main"}` |

Turn on failure notifications, then save.

## 3. Test
Press **Test run**. A status of **204** (or 200) means success. A new run appears in the repo's **Actions** tab.

| Status | Usual cause |
|---|---|
| 401 | Token wrong or expired, or `Bearer ` missing |
| 403 | Token lacks *Actions: Read and write* |
| 404 | Wrong owner/repo/file name, or the token cannot see the repo |
| 422 | Branch in the body is not `main`, or the workflow has no `workflow_dispatch` |

The website changes a few minutes after each run. Keep only one timer: leave `schedule:` commented out in
`collect.yml` while cron-job.org is on.

To stop the 11 PM run, remove `23` here, from `SCHEDULE_HOURS` in `collector.py`, and the `17` in the backup cron.
Also change the header text "4 AM – 11 PM" in `web/index.html`.
