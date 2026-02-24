const { test, expect } = require('@playwright/test');
const data = require('../../utils/testData');
const { TodoPage } = require('../../pages/TodoPage'); // match filename exactly

test.describe('TodoMVC UI (POM) @ui', () => {
  test('can add todos', async ({ page }) => {
    const todo = new TodoPage(page);
    await todo.goto();

    await todo.addTodo(data.todos.first);
    await todo.addTodo(data.todos.second);

    await todo.expectTodoCount(2);
    await expect(page).toHaveTitle(/TodoMVC/);
  });

  test('can complete and clear a todo', async ({ page }) => {
    const todo = new TodoPage(page);
    await todo.goto();

    await todo.addTodo(data.todos.completeMe);
    await todo.toggleTodo(0);
    await todo.clearCompleted();

    await todo.expectTodoCount(0);
  });
});