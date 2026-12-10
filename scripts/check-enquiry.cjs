const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require(process.env.TVK_PLAYWRIGHT || "playwright");

const origin = process.env.TVK_QA_ORIGIN || "http://127.0.0.1:4178";
const output = path.resolve(process.env.TVK_QA_OUTPUT || "artifacts/master-optimization/after");
const checks = [];

function check(name, pass) {
  checks.push({ name, pass: Boolean(pass) });
}

async function main() {
  const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    let response;
    let posted;
    let shouldRelease;
    await page.route(origin + "/enquiry-form.html", async route => {
      const request = route.request();
      posted = new URLSearchParams(request.postData() || "");
      if (shouldRelease) await shouldRelease;
      if (response === "network") return route.abort();
      await route.fulfill({ status: response === "error" ? 503 : 200, contentType: "text/html",
        body: response === "static" ? '<meta name="tvk-form-definition" content="true">' : "<p>Received</p>" });
    });

    async function openForm() {
      await page.goto(origin + "/book?service=weddings&project=outdoor-couple-portraits");
      await page.waitForFunction(() => document.querySelector("#enquiry-service")?.value === "weddings");
      await page.locator("#enquiry-name").fill("Local browser fixture");
      await page.locator("#enquiry-email").fill("qa@example.invalid");
      await page.locator("#enquiry-coverage").selectOption("Photography");
      await page.locator("#enquiry-message").fill("A fixture for the local booking verification.");
      await page.locator("#enquiry-consent").check();
    }

    await openForm();
    for (const mode of ["static", "error", "network"]) {
      response = mode;
      await page.getByRole("button", { name: "Send my enquiry" }).click();
      check(mode + " reports failure honestly", await page.getByRole("alert").filter({ hasText: "couldn’t confirm" }).waitFor({ timeout: 3000 }).then(() => true).catch(() => false));
      check(mode + " preserves entry", await page.locator("#enquiry-name").inputValue() === "Local browser fixture");
    }
    await page.getByRole("button", { name: "Prepare for Instagram" }).click();
    const draft = await page.locator("#prepared-message").inputValue();
    check("Manual path preserves selected project", draft.includes("Project reference: Outdoor Couple Portraits"));

    await openForm();
    response = "accepted";
    let release;
    shouldRelease = new Promise(resolve => { release = resolve; });
    await page.getByRole("button", { name: "Send my enquiry" }).click();
    check("Pending state blocks duplicate submissions", await page.getByRole("button", { name: "Sending…" }).isDisabled());
    release();
    await page.getByRole("heading", { name: "Enquiry received." }).waitFor();
    check("Successful response is acknowledged", await page.getByRole("heading", { name: "Enquiry received." }).isVisible());
    check("Expected form fields were sent", posted.get("form-name") === "tvk-enquiry" &&
      posted.get("project") === "Outdoor Couple Portraits" && posted.get("service") === "Weddings & couples" &&
      posted.get("consent") === "Yes" && posted.get("website") === "");
  } finally {
    await browser.close();
    fs.mkdirSync(output, { recursive: true });
    fs.writeFileSync(path.join(output, "enquiry-checks.json"), JSON.stringify(checks, null, 2));
  }
  console.log(JSON.stringify(checks, null, 2));
  if (checks.some(item => !item.pass)) process.exitCode = 1;
}

main().catch(error => { console.error(error); process.exitCode = 1; });
