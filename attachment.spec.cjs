const { test } = require('@playwright/test');

test('repeat a step with distinct attachments', async () => {
  for (const name of ['first', 'second']) {
    await test.step('capture', async step => {
      await step.attach(name, { body: 'capture ' + name, contentType: 'text/plain' });
    });
  }
});
