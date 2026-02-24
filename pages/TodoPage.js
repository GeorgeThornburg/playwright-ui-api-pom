const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class TodoPage extends BasePage {
  constructor(page) {
    super(page);
    this.newTodoInput = page.locator('.new-todo');
    this.todoItems = page.locator('.todo-list li');
    this.clearCompletedBtn = page.locator('.clear-completed');
  }

  async goto() {
    await this.page.goto('/todomvc/');
  }

  async addTodo(text) {
    await this.newTodoInput.fill(text);
    await this.newTodoInput.press('Enter');
  }

  async expectTodoCount(count) {
    await expect(this.todoItems).toHaveCount(count);
  }

  async toggleTodo(index = 0) {
    await this.todoItems.nth(index).locator('.toggle').click();
  }

  async clearCompleted() {
    await this.clearCompletedBtn.click();
  }
}

module.exports = { TodoPage };