import { request, expect } from '@playwright/test';

export class CommonFunctions {
  constructor(page) {
    this.page = page;
  }

  // ---------- Web Actions ----------
  async click(locator) {
    await this.page.locator(locator).waitFor({ state: 'visible' });
    await this.page.locator(locator).click();
  }

  async fill(locator, value) {
    await this.page.locator(locator).waitFor({ state: 'visible' });
    await this.page.locator(locator).fill(value);
  }

  async getText(locator) {
    await this.page.locator(locator).waitFor({ state: 'visible' });
    return await this.page.locator(locator).innerText();
  }

  async selectDropdown(locator, value) {
    await this.page.locator(locator).waitFor({ state: 'visible' });
    await this.page.selectOption(locator, value);
  }

  async switchFrame(frameLocator) {
    return await this.page.frameLocator(frameLocator);
  }

  async clickDatePicker(locator, date) {
    await this.page.locator(locator).waitFor({ state: 'visible' });
    await this.page.locator(locator).fill(date);
  }

  // ---------- API Actions ----------
  async apiGet(url, headers = {}) {
    const context = await request.newContext();
    const response = await context.get(url, { headers });
    expect(response.ok()).toBeTruthy();
    return await response.json();
  }

  async apiPost(url, data, headers = {}) {
    const context = await request.newContext();
    const response = await context.post(url, { data, headers });
    expect(response.ok()).toBeTruthy();
    return await response.json();
  }

  async apiPut(url, data, headers = {}) {       // id for update is yet to be added in url
    const context = await request.newContext();
    const response = await context.put(url, { data, headers });
    expect(response.ok()).toBeTruthy();
    return await response.json();
  }

  async apiDelete(url, data, headers = {}) {  // id for delete is yet to be added in url
    const context = await request.newContext();
    const response = await context.delete(url, { data, headers });
    expect(response.ok()).toBeTruthy();
    return await response.json();
  }
}
