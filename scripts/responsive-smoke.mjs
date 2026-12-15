import { spawn } from "node:child_process"
import { mkdir, writeFile } from "node:fs/promises"
import path from "node:path"
import { setTimeout as delay } from "node:timers/promises"
import { createRequire } from "node:module"

const require = createRequire(import.meta.url)
const { chromium } = require(process.env.PLAYWRIGHT_PACKAGE_PATH || "playwright")

const baseUrl = "http://127.0.0.1:4173"
const artifactDirectory = path.resolve("artifacts/responsive-smoke")
const viewports = [
  { name: "320px-phone", width: 320, height: 720 },
  { name: "360px-phone", width: 360, height: 780 },
  { name: "390px-phone", width: 390, height: 844 },
  { name: "430px-phone", width: 430, height: 932 },
  { name: "768px-tablet", width: 768, height: 1024 },
  { name: "1024px-small-laptop", width: 1024, height: 768 },
  { name: "1366px-desktop", width: 1366, height: 900 },
]

const server = spawn(
  process.platform === "win32" ? "npm.cmd" : "npm",
  ["run", "preview", "--", "--host", "127.0.0.1", "--port", "4173", "--strictPort"],
  { stdio: "inherit", shell: process.platform === "win32" },
)

let browser
const results = []

async function waitForPreview() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(baseUrl)
      if (response.ok) return
    } catch {
      // The preview server may still be starting.
    }
    await delay(500)
  }
  throw new Error("Vite preview did not become available within 30 seconds.")
}

async function assertNoHorizontalOverflow(page, viewportName, viewName) {
  const dimensions = await page.evaluate(() => ({
    viewportWidth: document.documentElement.clientWidth,
    documentWidth: document.documentElement.scrollWidth,
  }))
  if (dimensions.documentWidth > dimensions.viewportWidth + 1) {
    throw new Error(
      `${viewportName} / ${viewName}: horizontal overflow (${dimensions.documentWidth}px document in ${dimensions.viewportWidth}px viewport).`,
    )
  }
}

try {
  await waitForPreview()
  await mkdir(artifactDirectory, { recursive: true })
  browser = await chromium.launch({ headless: true })

  for (const viewport of viewports) {
    const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height } })
    const page = await context.newPage()
    const pageErrors = []
    page.on("pageerror", (error) => pageErrors.push(error.message))

    await page.goto(baseUrl, { waitUntil: "domcontentloaded" })
    await page.getByRole("button", { name: "Get Started" }).waitFor()
    await assertNoHorizontalOverflow(page, viewport.name, "welcome")
    if (viewport.width <= 430) {
      await page.screenshot({ path: path.join(artifactDirectory, `${viewport.name}-welcome.png`) })
    }

    await page.getByRole("button", { name: "Get Started" }).click()
    await page.getByRole("heading", { name: "Ready to build your Azure skills?" }).waitFor()
    await assertNoHorizontalOverflow(page, viewport.name, "home")
    await page.mouse.move(viewport.width - 16, viewport.height - 16)
    if (viewport.width > 850) {
      const collapsedLayout = await page.evaluate(() => ({
        sidebarWidth: document.querySelector(".sidebar")?.getBoundingClientRect().width ?? 0,
        mainMarginLeft: Number.parseFloat(getComputedStyle(document.querySelector(".main")).marginLeft),
      }))
      if (collapsedLayout.sidebarWidth > 100 || collapsedLayout.mainMarginLeft < 70) {
        throw new Error(`${viewport.name}: desktop sidebar is not in its collapsed layout: ${JSON.stringify(collapsedLayout)}`)
      }
      await page.locator(".sidebar").hover()
      await page.waitForTimeout(260)
      const expandedLayout = await page.evaluate(() => ({
        sidebarWidth: document.querySelector(".sidebar")?.getBoundingClientRect().width ?? 0,
        mainMarginLeft: Number.parseFloat(getComputedStyle(document.querySelector(".main")).marginLeft),
      }))
      if (expandedLayout.sidebarWidth < 200 || expandedLayout.mainMarginLeft < 200) {
        throw new Error(`${viewport.name}: expanded desktop navigation overlaps the main content: ${JSON.stringify(expandedLayout)}`)
      }
      await page.mouse.move(viewport.width - 16, viewport.height - 16)
      await page.waitForTimeout(260)
    }
    if (viewport.width === 390 || viewport.width === 1366) {
      await page.screenshot({ path: path.join(artifactDirectory, `${viewport.name}-home.png`) })
    }

    await page.getByRole("button", { name: "Start with Cloud concepts" }).click()
    const enrollmentDialog = page.getByRole("dialog", { name: "You're enrolled!" })
    if (await enrollmentDialog.isVisible().catch(() => false)) {
      await enrollmentDialog.getByRole("button", { name: "Start Learning" }).click()
    }
    await page.getByText("Cloud Concepts, Benefits & Cost Management").first().waitFor()
    await page.waitForTimeout(300)
    await assertNoHorizontalOverflow(page, viewport.name, "module")
    if (viewport.width === 390 || viewport.width === 1366) {
      await page.screenshot({ path: path.join(artifactDirectory, `${viewport.name}-module.png`) })
    }

    if (viewport.width <= 850) {
      await page.getByRole("button", { name: "Open main navigation" }).click()
      await page.getByRole("navigation", { name: "Main navigation" }).waitFor()
      await assertNoHorizontalOverflow(page, viewport.name, "open-navigation")
    }
    await page.getByRole("button", { name: "Practice quizzes", exact: true }).click()
    await page.getByText("Each exam contains 45 non-overlapping questions").waitFor()
    await assertNoHorizontalOverflow(page, viewport.name, "practice-quizzes")
    if (viewport.width <= 850) {
      await page.getByRole("button", { name: "Open main navigation" }).waitFor()
    }

    if (pageErrors.length) {
      throw new Error(`${viewport.name}: browser errors: ${pageErrors.join("; ")}`)
    }
    results.push({ viewport: viewport.name, width: viewport.width, status: "passed" })
    await context.close()
  }

  await writeFile(
    path.join(artifactDirectory, "summary.json"),
    JSON.stringify({ testedAt: new Date().toISOString(), results }, null, 2),
  )
  process.stdout.write(`Responsive smoke test passed at ${results.length} viewport widths.\n`)
} catch (error) {
  await writeFile(
    path.join(artifactDirectory, "summary.json"),
    JSON.stringify({ results, error: error instanceof Error ? error.message : String(error) }, null, 2),
  ).catch(() => {})
  throw error
} finally {
  if (browser) await browser.close()
  server.kill("SIGTERM")
}
