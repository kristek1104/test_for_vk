import { Page, Locator } from "@playwright/test";

enum WidgetPageSelectors {
    WRAPPER = '.sc-dino-typography-h > [class^="widget__"]',  // исправлено: закрыта кавычка и скобка
    WIDGET_BODY = '[class^="widgetWrapper"] > [class^="widget__"]',
    HEADER_TEXT = 'header h5',
    BUTTON_OPEN = '[data-test="openWidget"]',
    BUTTON_WRITE_TO_US = '[class^="btn"]',
    ARTICLE_POPULAR_TITLE = '[class^="popularTitle__"]',
    ARTICLE_POPULAR_LIST = '[class^="popularTitle__"] + ul[class^="articles__"]', // исправлено: безопасный селектор
    ARTICLE_POPULAR_LIST_ITEM = '[class^="popularTitle__"] + ul[class^="articles__"] > li', // исправлено: без вложенной интерполяции
}

export class WidgetPage {
    static selector = WidgetPageSelectors;

    constructor(protected page: Page) {}

    wrapper(): Locator {
        return this.page.locator(WidgetPage.selector.WRAPPER);
    }

    async openWidget(): Promise<void> {
        const button = this.wrapper().locator(WidgetPage.selector.BUTTON_OPEN);
        await button.waitFor({ state: 'visible' });
        await button.click();
    }

    async getPopularArticles(): Promise<Locator[]> {
        const list = this.wrapper().locator(WidgetPage.selector.ARTICLE_POPULAR_LIST_ITEM);
        await list.first().waitFor({ state: 'visible' });
        return await list.all();
    }

    async getPopularArticlesCount(): Promise<number> {
        const articles = await this.getPopularArticles();
        return articles.length;
    }

    async clickWriteToUs(): Promise<void> {
        const button = this.wrapper().locator(WidgetPage.selector.BUTTON_WRITE_TO_US);
        await button.waitFor({ state: 'visible' });
        await button.click();
    }

    async getTitle(): Promise<string | null> {
        const title = this.wrapper().locator(WidgetPage.selector.HEADER_TEXT);
        await title.waitFor({ state: 'visible' });
        return await title.textContent();
    }

    async getWidgetBody(): Promise<Locator> {
        const body = this.page.locator(WidgetPage.selector.WIDGET_BODY);
        await body.waitFor({ state: 'attached' });
        return body;
    }
}