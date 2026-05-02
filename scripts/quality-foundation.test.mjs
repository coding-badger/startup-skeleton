import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();

function readJson(path) {
  return JSON.parse(readFileSync(join(root, path), "utf8"));
}

function readText(path) {
  return readFileSync(join(root, path), "utf8");
}

describe("quality foundation", () => {
  it("exposes reusable verification and generation scripts", () => {
    const packageJson = readJson("package.json");

    expect(packageJson.scripts).toMatchObject({
      "test:run": "vitest --run",
      "test:e2e": "playwright test",
      verify: "npm run lint && npm run test:run && npm run build",
      "db:types": "supabase gen types typescript --local --schema public > src/types/database.ts",
      "db:types:linked":
        "supabase gen types typescript --linked --schema public > src/types/database.ts",
    });
  });

  it("has a GitHub Actions workflow that runs the main quality checks", () => {
    const workflowPath = ".github/workflows/ci.yml";

    expect(existsSync(join(root, workflowPath))).toBe(true);

    const workflow = readText(workflowPath);

    expect(workflow).toContain("npm ci");
    expect(workflow).toContain("npm run lint");
    expect(workflow).toContain("npm run test:run");
    expect(workflow).toContain("npm run build");
    expect(workflow).toContain("npx playwright install --with-deps chromium");
    expect(workflow).toContain("npm run test:e2e");
  });

  it("has Playwright smoke tests for the reusable public and auth surfaces", () => {
    const smokeTestPath = "e2e/smoke.spec.ts";

    expect(existsSync(join(root, "playwright.config.ts"))).toBe(true);
    expect(existsSync(join(root, smokeTestPath))).toBe(true);

    const smokeTest = readText(smokeTestPath);

    expect(smokeTest).toContain("/");
    expect(smokeTest).toContain("/login");
    expect(smokeTest).toContain("/signup");
    expect(smokeTest).toContain("/dashboard");
  });

  it("has repository collaboration and maintenance defaults", () => {
    [
      ".github/dependabot.yml",
      ".github/pull_request_template.md",
      ".github/ISSUE_TEMPLATE/bug_report.yml",
      ".github/ISSUE_TEMPLATE/feature_request.yml",
      ".github/ISSUE_TEMPLATE/config.yml",
      ".cursor/rules/startup-skeleton.mdc",
      "AGENTS.md",
      "CONTRIBUTING.md",
      "SECURITY.md",
      ".nvmrc",
    ].forEach((path) => {
      expect(existsSync(join(root, path)), path).toBe(true);
    });

    const dependabot = readText(".github/dependabot.yml");

    expect(dependabot).toContain('package-ecosystem: "npm"');
    expect(dependabot).toContain('package-ecosystem: "github-actions"');

    const agents = readText("AGENTS.md");

    expect(agents).toContain("Update README.md and project.md");
    expect(agents).toContain("npm run verify");

    const packageJson = readJson("package.json");

    expect(packageJson.engines).toMatchObject({
      node: ">=24 <25",
      npm: ">=11",
    });
    expect(readText(".nvmrc").trim()).toBe("24");
  });
});
