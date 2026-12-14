import { expect, test } from "@playwright/test";

test("a button updates the page", async ({ page }) => {
  await page.setContent(`
    <button type="button">Say hello</button>
    <p role="status"></p>
    <script>
      document.querySelector("button").addEventListener("click", () => {
        document.querySelector('[role="status"]').textContent = "Hello, Playwright!";
      });
    </script>
  `);

  await page.getByRole("button", { name: "Say hello" }).click();
  await expect(page.getByRole("status")).toHaveText("Hello, Playwright!");
});
