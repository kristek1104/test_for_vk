import { test, expect } from '@playwright/test';
import { WidgetPage } from './widget.page';

test.describe('Uchi.ru widget', () => {
  let widgetPage: WidgetPage;

  test.beforeEach(async ({ page }) => {
    widgetPage = new WidgetPage(page);
    await page.goto('/');

    const cookieButton = page.locator('._UCHI_COOKIE__button');
    if (await cookieButton.isVisible()) {
      await cookieButton.click();
    }
  });

  test('widget opens and body is visible', async () => {
    await widgetPage.openWidget();
    await expect(widgetPage.getWidgetBody()).toBeVisible();
  });

  test('widget has non-empty title', async () => {
    await widgetPage.openWidget();
    const title = await widgetPage.getTitle();
    expect(title).not.toBeNull();
    expect(title?.length).toBeGreaterThan(0);
  });

  test('popular articles list is not empty', async () => {
    await widgetPage.openWidget();
    const articles = await widgetPage.getPopularArticles();
    expect(articles.length).toBeGreaterThan(0);
  });
});