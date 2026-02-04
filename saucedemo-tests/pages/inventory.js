// pages/inventory.js (expect মুছে দাও, logout-এ waitForSelector রাখো expect ছাড়া)

export class InventoryPage {
  constructor(page) {
    this.page = page;
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.resetLink = page.locator('#reset_sidebar_link');
    this.logoutLink = page.locator('#logout_sidebar_link');
    this.sortSelect = page.locator('.product_sort_container');
    this.cartLink = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async openMenu() {
    await this.menuButton.waitFor({ state: 'visible', timeout: 40000 });
    await this.menuButton.click({ force: true, timeout: 15000 });
    await this.page.locator('.bm-menu').waitFor({ state: 'visible', timeout: 15000 });
  }

  async resetAppState() {
    await this.openMenu();
    await this.resetLink.scrollIntoViewIfNeeded({ timeout: 10000 });
    await this.page.waitForTimeout(500);
    await this.resetLink.click({ force: true, timeout: 10000 });
    await this.cartBadge.waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
    await this.page.waitForTimeout(1500);
  }

  async logout() {
    await this.openMenu();
    await this.logoutLink.scrollIntoViewIfNeeded({ timeout: 10000 });
    await this.page.waitForTimeout(500);
    await this.logoutLink.click({ force: true, timeout: 10000 });

    // expect ছাড়া চেক: login button visible হওয়া পর্যন্ত অপেক্ষা
    await this.page.locator('[data-test="login-button"]').waitFor({ state: 'visible', timeout: 30000 });
  }

  async addToCart(index) {
    const item = this.page.locator('.inventory_item').nth(index);
    const addBtn = item.locator('button:has-text("Add to cart")');
    await addBtn.waitFor({ state: 'visible', timeout: 20000 });
    await addBtn.click({ force: true });
  }

  async sortZtoA() {
    await this.sortSelect.waitFor({ state: 'visible', timeout: 20000 });
    await this.sortSelect.selectOption('za');
    await this.page.locator('.inventory_item').first().waitFor({ state: 'visible', timeout: 20000 });
    await this.page.waitForTimeout(2000);
  }

  async goToCart() {
    await this.cartLink.click();
    await this.page.waitForURL(/cart\.html$/, { timeout: 20000 });
  }

  async getProductName(index) {
    const nameLocator = this.page.locator('.inventory_item_name').nth(index);
    await nameLocator.waitFor({ state: 'visible', timeout: 10000 });
    return await nameLocator.textContent();
  }
}