import { Page } from '@playwright/test';

export type AlertAction = 'accept' | 'dismiss' | 'type';

export interface AlertHandlerOptions {
  simple?: { action?: 'accept' | 'dismiss' };
  confirm?: { action?: 'accept' | 'dismiss' };
  prompt?: { action?: 'accept' | 'dismiss'; text?: string };
}

export async function handleAlerts(page: Page, options: AlertHandlerOptions = {}) {
  page.on('dialog', async (dialog) => {
    const name = dialog.type();

    if (name === 'alert') {
      const simpleConfig = options.simple ?? {};
      console.log(`Simple alert: ${dialog.message()}`);
      if (simpleConfig.action !== 'dismiss') {
        await dialog.accept();
      }
    }

    if (name === 'confirm') {
      const confirmConfig = options.confirm ?? {};
      console.log(`Confirm dialog: ${dialog.message()}`);
      if (confirmConfig.action === 'dismiss') {
        await dialog.dismiss();
      } else {
        await dialog.accept();
      }
    }

    if (name === 'prompt') {
      const promptConfig = options.prompt ?? {};
      console.log(`Prompt dialog: ${dialog.message()}`);
      if (promptConfig.action === 'dismiss') {
        await dialog.dismiss();
      } else {
        await dialog.accept(promptConfig.text ?? 'Playwright');
      }
    }
  });
}
