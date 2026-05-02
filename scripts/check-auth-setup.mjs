import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const requiredAuthEnvKeys = [
  "NEXT_PUBLIC_APP_URL",
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
  "SUPABASE_SECRET_KEY",
  "SUPABASE_AUTH_EXTERNAL_GOOGLE_CLIENT_ID",
  "SUPABASE_AUTH_EXTERNAL_GOOGLE_CLIENT_SECRET",
];

export function parseEnvText(text) {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"))
    .reduce((env, line) => {
      const equalsIndex = line.indexOf("=");

      if (equalsIndex === -1) {
        return env;
      }

      const key = line.slice(0, equalsIndex).trim();
      const rawValue = line.slice(equalsIndex + 1).trim();
      const value = rawValue.replace(/^["']|["']$/g, "");

      return {
        ...env,
        [key]: value,
      };
    }, {});
}

export function loadLocalEnv(cwd = process.cwd()) {
  const envFiles = [".env", ".env.local"];

  return envFiles.reduce(
    (env, file) => {
      const path = resolve(cwd, file);

      if (!existsSync(path)) {
        return env;
      }

      return {
        ...env,
        ...parseEnvText(readFileSync(path, "utf8")),
      };
    },
    { ...process.env },
  );
}

function isMissing(value) {
  return !value || value.startsWith("replace-with-");
}

export function missingAuthEnvKeys(env) {
  return requiredAuthEnvKeys.filter((key) => isMissing(env[key]));
}

function originFor(url) {
  return new URL(url).origin;
}

function supabaseAuthCallbackUrl(supabaseUrl) {
  return `${originFor(supabaseUrl)}/auth/v1/callback`;
}

export function authSetupSummary(env) {
  const appOrigin = originFor(env.NEXT_PUBLIC_APP_URL);
  const supabaseCallbackUrl = supabaseAuthCallbackUrl(env.NEXT_PUBLIC_SUPABASE_URL);

  return {
    googleAuthorizedJavaScriptOrigins: [appOrigin],
    googleAuthorizedRedirectUris: [supabaseCallbackUrl],
    supabaseRedirectUrls: [`${appOrigin}/auth/callback`, `${appOrigin}/**`],
    supabaseSiteUrl: appOrigin,
  };
}

function printList(title, items) {
  console.log(`\n${title}`);
  items.forEach((item) => console.log(`- ${item}`));
}

export function runAuthSetupCheck(cwd = process.cwd()) {
  const env = loadLocalEnv(cwd);
  const missing = missingAuthEnvKeys(env);

  if (missing.length > 0) {
    console.error("Missing or placeholder auth environment variables:");
    missing.forEach((key) => console.error(`- ${key}`));
    console.error("\nCopy .env.example to .env.local and fill these values.");
    return 1;
  }

  const summary = authSetupSummary(env);

  console.log("Auth setup inputs look present.");
  console.log(`\nSupabase Site URL:\n- ${summary.supabaseSiteUrl}`);
  printList("Supabase Redirect URLs", summary.supabaseRedirectUrls);
  printList("Google Authorized JavaScript Origins", summary.googleAuthorizedJavaScriptOrigins);
  printList("Google Authorized Redirect URIs", summary.googleAuthorizedRedirectUris);

  return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = runAuthSetupCheck();
}
