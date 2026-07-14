import { test, expect } from "@playwright/test";

// Seed data contract (data/findings.json):
//   total 10 — open 7 / fixed 3
//   critical 2, high 3, medium 3, low 2
//   no finding is both low AND fixed (used for the empty-state edge case)

test.describe("AC1 — dashboard lists seeded findings", () => {
  test("dashboard shows 8-12 seeded findings, each with a severity badge", async ({
    page,
  }) => {
    await page.goto("/");
    const rows = page.getByTestId("finding-row");
    await expect(rows.first()).toBeVisible();

    const count = await rows.count();
    expect(count).toBeGreaterThanOrEqual(8);
    expect(count).toBeLessThanOrEqual(12);

    for (let i = 0; i < count; i++) {
      await expect(rows.nth(i).getByTestId("severity-badge")).toBeVisible();
    }
  });

  test("summary stat bar shows total, open vs fixed and per-severity counts", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByTestId("stat-bar")).toBeVisible();
    await expect(page.getByTestId("stat-total")).toHaveText("10");
    await expect(page.getByTestId("stat-open")).toHaveText("7");
    await expect(page.getByTestId("stat-fixed")).toHaveText("3");
    await expect(page.getByTestId("stat-critical")).toHaveText("2");
    await expect(page.getByTestId("stat-high")).toHaveText("3");
    await expect(page.getByTestId("stat-medium")).toHaveText("3");
    await expect(page.getByTestId("stat-low")).toHaveText("2");
  });
});

test.describe("AC2 — filtering updates the table instantly, no reload", () => {
  test("filtering by severity narrows the table without a page reload", async ({
    page,
  }) => {
    await page.goto("/");
    // Marker survives only if no full page navigation happens.
    await page.evaluate(() => {
      (window as { __noReload?: boolean }).__noReload = true;
    });

    await page.getByTestId("severity-filter").selectOption("critical");

    const rows = page.getByTestId("finding-row");
    await expect(rows).toHaveCount(2);
    for (let i = 0; i < 2; i++) {
      await expect(rows.nth(i).getByTestId("severity-badge")).toHaveText(
        /critical/i,
      );
    }

    const marker = await page.evaluate(
      () => (window as { __noReload?: boolean }).__noReload,
    );
    expect(marker).toBe(true);
  });

  test("filtering by status narrows the table without a page reload", async ({
    page,
  }) => {
    await page.goto("/");
    await page.evaluate(() => {
      (window as { __noReload?: boolean }).__noReload = true;
    });

    await page.getByTestId("status-filter").selectOption("fixed");

    const rows = page.getByTestId("finding-row");
    await expect(rows).toHaveCount(3);
    for (let i = 0; i < 3; i++) {
      await expect(rows.nth(i).getByTestId("status-badge")).toHaveText(
        /fixed/i,
      );
    }

    const marker = await page.evaluate(
      () => (window as { __noReload?: boolean }).__noReload,
    );
    expect(marker).toBe(true);
  });

  test("sorting flips between critical-first and low-first order", async ({
    page,
  }) => {
    await page.goto("/");
    const firstBadge = page
      .getByTestId("finding-row")
      .first()
      .getByTestId("severity-badge");

    await expect(firstBadge).toHaveText(/critical/i); // default order

    await page.getByTestId("sort-order").selectOption("low-first");
    await expect(firstBadge).toHaveText(/low/i);
  });

  test("edge case: a filter combination with no matches shows an empty state", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByTestId("severity-filter").selectOption("low");
    await page.getByTestId("status-filter").selectOption("fixed");

    await expect(page.getByTestId("finding-row")).toHaveCount(0);
    await expect(page.getByTestId("empty-state")).toBeVisible();
  });
});

test.describe("AC3 — finding detail view", () => {
  test("clicking a finding opens a detail view with file:line and a before/after diff", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByTestId("finding-row").first().click();

    await expect(page).toHaveURL(/\/findings\/f-001/);
    await expect(page.getByTestId("file-line")).toHaveText(
      "src/lib/checkout.ts:142",
    );
    await expect(page.getByTestId("before-code")).toBeVisible();
    await expect(page.getByTestId("after-code")).toBeVisible();
    await expect(page.getByTestId("before-code")).toContainText(
      'order.status !== "paid"',
    );
    await expect(page.getByTestId("after-code")).toContainText(
      "idempotencyKey",
    );
  });

  test("edge case: unknown finding id returns a 404", async ({ page }) => {
    const response = await page.goto("/findings/does-not-exist");
    expect(response?.status()).toBe(404);
  });
});

test.describe("AC4 — responsive, no console errors", () => {
  test("dashboard renders on a mobile viewport without horizontal overflow", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    await expect(page.getByTestId("stat-bar")).toBeVisible();
    await expect(page.getByTestId("finding-row").first()).toBeVisible();

    const overflows = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth + 1,
    );
    expect(overflows).toBe(false);
  });

  test("dashboard, detail and about pages load with no console errors", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    page.on("pageerror", (err) => errors.push(String(err)));

    await page.goto("/");
    await expect(page.getByTestId("finding-row").first()).toBeVisible();

    await page.goto("/findings/f-001");
    await expect(page.getByTestId("file-line")).toBeVisible();

    await page.goto("/about");
    await expect(page.getByTestId("methodology")).toBeVisible();

    expect(errors).toEqual([]);
  });
});

test.describe("AC5 — about page", () => {
  test("/about explains the audit methodology in 2-3 sentences", async ({
    page,
  }) => {
    await page.goto("/about");
    await expect(
      page.getByRole("heading", { name: /how this audit approach works/i }),
    ).toBeVisible();

    const text = (await page.getByTestId("methodology").innerText()).trim();
    const sentences = text
      .split(/(?<=[.!?])\s+/)
      .filter((s) => s.trim().length > 0);
    expect(sentences.length).toBeGreaterThanOrEqual(2);
    expect(sentences.length).toBeLessThanOrEqual(3);
  });
});
