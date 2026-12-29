const fs = require("node:fs");
const path = require("node:path");
const { chromium, firefox, webkit } = require(process.env.TVK_PLAYWRIGHT || "playwright");

const out = path.resolve(process.env.TVK_QA_EXPORT || "out");
const output = path.resolve(process.env.TVK_QA_OUTPUT || "artifacts/master-optimization/after");
const origin = process.env.TVK_QA_ORIGIN || "http://127.0.0.1:4173";
const baseline = process.argv.includes("--baseline");
const smoke = process.argv.includes("--smoke");
const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560];
const routes = fs.readdirSync(out, { recursive: true }).filter(file => file.endsWith(".html") && file !== "enquiry-form.html")
  .map(file => "/" + file.replaceAll("\\", "/").replace(/\.html$/, "").replace(/^index$/, ""));
const report = { routes, layouts: [], interactions: [], errors: [], browsers: [] };

function check(name, pass, details) {
  report.interactions.push({ name, pass: Boolean(pass), details });
}

async function inspect(browser, name, matrix) {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  page.on("pageerror", error => report.errors.push({ name, url: page.url(), error: error.message }));
  for (const route of smoke ? ["/", "/book", "/gallery", "/blog", "/blog/page/2"] : routes) {
    for (const width of matrix ? widths : [390, 1440]) {
      const height = width <= 430 ? 844 : width === 768 ? 1024 : 900;
      await page.setViewportSize({ width, height });
      const response = await page.goto(origin + route, { waitUntil: "domcontentloaded" });
      const layout = await page.evaluate(() => ({
        h1: document.querySelectorAll("main h1").length,
        overflow: document.documentElement.scrollWidth - innerWidth,
        headerOverflow: Math.max(0, document.querySelector(".header-bar").lastElementChild.getBoundingClientRect().right -
          document.querySelector(".header-bar").parentElement.getBoundingClientRect().right),
      }));
      report.layouts.push({ browser: name, route, width, status: response.status(), ...layout });
      if (matrix && [390, 768, 1440].includes(width)) {
        const label = route === "/" ? "home" : route.slice(1).replaceAll("/", "-");
        await page.screenshot({ path: path.join(output, "screenshots", label + "-" + width + ".png"), animations: "disabled" });
      }
    }
  }
  if (!baseline) {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(origin + "/blog");
    await page.getByRole("button", { name: "Open menu" }).click();
    check(name + " mobile Journal navigation", await page.getByRole("dialog").getByRole("link", { name: "Journal" }).isVisible());
    await page.keyboard.press("Escape");
    const search = page.getByRole("searchbox");
    await search.pressSequentially("kitchen");
    await page.locator(".journal-results-count").filter({ hasText: /^1 article$/ }).waitFor();
    check(name + " search", await page.locator("#journal-results article:visible").count() === 1);
    await page.getByLabel("Category", { exact: true }).selectOption("Sports Photography");
    await page.getByText("No articles match your filters.").waitFor();
    check(name + " empty search", await page.getByText("No articles match your filters.").isVisible());
    await page.getByRole("button", { name: "Clear filters" }).click();
    check(name + " clear filters", await page.locator("#journal-results article:visible").count() === 5);
    await page.getByRole("link", { name: "Page 2", exact: true }).click();
    await page.waitForURL("**/blog/page/2");
    check(name + " archive pagination", await page.getByRole("link", { name: "Page 2", exact: true }).getAttribute("aria-current") === "page");
    await page.goBack();
    await page.waitForURL("**/blog");
    await page.locator("#journal-results").getByRole("link", { name: /restaurant photoshoot/i }).click();
    await page.waitForURL("**/blog/restaurant-photoshoot-preparation");
    await page.getByRole("navigation", { name: "In this article" }).getByRole("link").first().click();
    check(name + " article contents", page.url().includes("#"));
    await page.getByRole("link", { name: "Plan a shoot" }).click();
    await page.waitForURL("**/book?service=food-beverage");
    check(name + " contextual booking prefill", await page.waitForFunction(() => document.querySelector("#enquiry-service")?.value === "food-beverage").then(() => true).catch(() => false));
    const submit = page.locator('.enquiry-form button[value="prepare"]');
    await submit.click();
    check(name + " required form fields", await page.locator("#enquiry-name").getAttribute("aria-invalid") === "true");
    await page.locator("#enquiry-name").fill("TVK local test");
    await page.locator("#enquiry-phone").fill("9000000000");
    await page.locator("#enquiry-coverage").selectOption("Photography");
    await page.locator("#enquiry-message").fill("A local test of the restaurant enquiry form.");
    await page.locator("#enquiry-consent").check();
    await submit.click();
    check(name + " honest Instagram draft", (await page.locator("#prepared-message").inputValue()).includes("food & beverage"));
    await page.getByRole("button", { name: "Edit your enquiry" }).click();
    check(name + " draft editing preserves fields", await page.locator("#enquiry-name").inputValue() === "TVK local test");
    await page.goto(origin + "/gallery");
    const photo = page.getByRole("button", { name: /view photo/i }).first();
    await photo.click();
    const dialog = page.getByRole("dialog", { name: "Project photo gallery" });
    await page.keyboard.press("ArrowRight");
    check(name + " gallery keyboard", (await dialog.locator("[aria-live]").innerText()).includes("2 /"));
    await page.keyboard.press("Escape");
    check(name + " gallery focus restored", await photo.evaluate(element => document.activeElement === element));
    await page.getByText("More categories", { exact: true }).click();
    await page.getByRole("navigation", { name: "Categories without published photographs" }).getByRole("link", { name: "Sports", exact: true }).click();
    await page.waitForURL("**/gallery/sports");
    check(name + " empty gallery category", await page.getByText("No photographs in this collection yet").isVisible());
    check(name + " empty gallery noindex", (await page.locator('meta[name="robots"]').getAttribute("content")).includes("noindex"));
    const missing = await page.goto(origin + "/missing-route-check");
    check(name + " missing route", missing.status() === 404);
    await page.goto(origin + "/");
    check(name + " light palette", await page.locator("body").evaluate(element => getComputedStyle(element).backgroundColor === "rgb(244, 243, 240)"));
    check(name + " reduced motion", await page.locator(".studio-marquee-track").evaluateAll(elements =>
      elements.length === 3 && elements.every(element => getComputedStyle(element).animationName === "none")));
    const wall = page.locator(".photo-wall");
    check(name + " featured photos", await wall.locator("button").count() === 18);
    await wall.locator("button").first().click();
    const viewer = page.locator("#selected-work dialog[open]");
    await viewer.waitFor();
    const project = viewer.locator(".studio-text-link");
    const firstProject = await project.getAttribute("href");
    await page.keyboard.press("ArrowRight");
    check(name + " selected photo project link", firstProject.startsWith("/work/") && firstProject !== await project.getAttribute("href"));
    await page.keyboard.press("Escape");
    await page.locator(".mobile-filter select").selectOption("portraits");
    check(name + " mobile work filter", await page.locator(".selected-grid article").count() === 1);
    await page.getByRole("link", { name: "Book a call", exact: true }).click();
    await page.getByRole("heading", { name: "Request a call with Kartik." }).waitFor();
    check(name + " callback form", page.url().endsWith("/book?call=1#enquiry") &&
      await page.locator("#enquiry-phone").evaluate(input => input.required));
  }
  await context.close();
}

async function main() {
  fs.mkdirSync(path.join(output, "screenshots"), { recursive: true });
  const engines = baseline ? [["Chromium", chromium]] : [["Chromium", chromium], ["Firefox", firefox], ["WebKit", webkit]];
  for (const [name, engine] of engines) {
    let browser;
    try {
      browser = await engine.launch(name === "Chromium" && process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
    } catch (error) {
      report.browsers.push({ name, unavailable: error.message.split("\n")[0] });
      continue;
    }
    report.browsers.push({ name, version: browser.version() });
    try {
      await inspect(browser, name, name === "Chromium" && !smoke);
    } finally {
      await browser.close();
      fs.writeFileSync(path.join(output, "matrix.json"), JSON.stringify(report, null, 2));
    }
  }
  const failures = report.layouts.filter(item => (item.route === "/404" ? item.status !== 404 && item.status !== 200 : item.status !== 200) || item.overflow > 1 || item.h1 !== 1 || item.headerOverflow > 2);
  console.log(JSON.stringify({ layouts: report.layouts.length, failures, interactions: report.interactions, errors: report.errors, browsers: report.browsers }, null, 2));
  if (failures.length || report.errors.length || report.interactions.some(item => !item.pass)) process.exitCode = 1;
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
