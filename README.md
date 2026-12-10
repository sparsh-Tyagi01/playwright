# HTML report shows the wrong status for repeated steps

From this directory, run:

```sh
npm ci
npm test
npx playwright show-report
```

Open each test listed below and inspect the `capture` row under **Test Steps**.

| Test | Expected | Actual in Playwright 1.65.2 |
| --- | --- | --- |
| passed then skipped | One passed step followed by one skipped step | One passed row with a count of two |
| skipped then passed | One skipped step followed by one passed step | One skipped row with a count of two |
| two different skip reasons | Both reasons are visible | One skipped row shows only the first reason |
| two passed steps | One passed row with a count of two | One passed row with a count of two |

To check a report generated from a blob, stop the report server and run:

```sh
npm test -- --reporter=blob
PLAYWRIGHT_HTML_OPEN=never npx playwright merge-reports --reporter=html ./blob-report
npx playwright show-report
```

The tests do not launch a browser. Use a browser to view the report.
