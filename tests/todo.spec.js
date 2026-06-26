import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("https://demo.playwright.dev/todomvc");
});

test("menambah satu item todo", async ({ page }) => {
  const input = page.getByPlaceholder("What needs to be done?");
  await input.fill("Belajar Playwright");
  await input.press("Enter");
  // Assertion: item muncul di daftar
  await expect(page.getByText("Belajar Playwright")).toBeVisible();
});

test("menandai item selesai", async ({ page }) => {
  const input = page.getByPlaceholder("What needs to be done?");
  await input.fill("Kerjakan jobsheet");
  await input.press("Enter");
  // Centang checkbox
  await page.getByRole("checkbox", { name: "Toggle Todo" }).check();
  // Assertion: item bertanda completed
  await expect(page.getByTestId("todo-item")).toHaveClass(/completed/);
});

// LAKUKAN TANTANGAN: Test menghapus item todo
test("menghapus item todo", async ({ page }) => {
  const input = page.getByPlaceholder("What needs to be done?");
  await input.fill("Item yang akan dihapus");
  await input.press("Enter");

  // Ambil elemen todo item
  const todoItem = page.getByTestId("todo-item").filter({ hasText: "Item yang akan dihapus" });

  // Hover ke arah item agar tombol hapus (destroy button '×') muncul/visible
  await todoItem.hover();

  // Klik tombol hapus bermodel role button dengan nama 'Delete' atau class khusus
  await todoItem.getByRole("button", { name: "Delete" }).click();

  // Assertion: Pastikan teks tersebut sudah tidak ada lagi di halaman web
  await expect(page.getByText("Item yang akan dihapus")).not.toBeVisible();
});
