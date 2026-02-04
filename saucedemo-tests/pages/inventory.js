export class InventoryPage {
  constructor(page) {
    this.page = page;
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.resetLink = page.locator('#reset_sidebar_link');
    this.logoutLink = page.locator('#logout_sidebar_link');
    this.sortSelect = page.locator('.product_sort_container');
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async resetAppState() {
    await this.menuButton.click();
    await this.resetLink.click();
    await this.page.waitForTimeout(500);
  }

  async logout() {
    await this.menuButton.click();
    await this.logoutLink.click();
  }

  async addToCart(index) {
    await this.page.locator(`.inventory_item >> nth=${index} >> [data-test^="add-to-cart"]`).click();
  }

  async sortZtoA() {
    await this.sortSelect.selectOption('za');
  }

  async goToCart() {
    await this.cartLink.click();
  }

  async getProductName(index) {
    return await this.page.locator(`.inventory_item_name >> nth=${index}`).textContent();
  }
}