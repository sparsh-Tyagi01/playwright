# Missing attachment link on a repeated Playwright step

Run these commands from this directory:

```sh
npm ci
npm test
npx playwright show-report
```

Open **repeat a step with distinct attachments**. Under **Test Steps**, there is one `capture × 2` row. Its paperclip link reveals `first`. Both `first` and `second` appear in the result's attachments, but the step has no link to `second`.

To reproduce with a blob-merged report, stop the report server and run:

```sh
npm test -- --reporter=blob
PLAYWRIGHT_HTML_OPEN=never npx playwright merge-reports --reporter=html ./blob-report
npx playwright show-report
```

The test does not launch a browser. Use any browser to view the report.
