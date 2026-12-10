const { test } = require('@playwright/test');

const scenarios = [
  ['passed then skipped', [false, true], ['skip condition']],
  ['skipped then passed', [true, false], ['skip condition']],
  ['two different skip reasons', [true, true], ['first reason', 'second reason']],
  ['two passed steps', [false, false], []],
];

for (const [scenario, skip, reasons] of scenarios) {
  test(scenario, async () => {
    for (let i = 0, skipped = 0; i < skip.length; i++) {
      await test.step('capture', step => {
        if (skip[i])
          step.skip(true, reasons[skipped++]);
      });
    }
  });
}
