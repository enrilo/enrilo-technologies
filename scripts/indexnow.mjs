#!/usr/bin/env node
/**
 * Tells IndexNow search engines (Bing, Yandex, Seznam, Naver, …) that the
 * site's pages changed, so they recrawl them soon. Bing's index also feeds
 * ChatGPT search and Copilot.
 *
 * Run it yourself after deploying a change to page content:
 *   npm run indexnow             send every URL in the live sitemap
 *   npm run indexnow -- --dry-run   check everything, but send nothing
 *
 * The key file public/<KEY>.txt must be deployed first; the script checks it
 * is live before sending. The key is meant to be public.
 */

const SITE = "https://www.enrilotechnologies.com";
const KEY = "18857e34c7a90373ef440a404d85441b";
const KEY_LOCATION = `${SITE}/${KEY}.txt`;
const SITEMAP = `${SITE}/sitemap.xml`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

const dryRun = process.argv.includes("--dry-run");

function fail(message) {
  console.error(`\n✗ ${message}\n`);
  process.exit(1);
}

async function get(url) {
  const res = await fetch(url, { headers: { "User-Agent": "indexnow-submit-script" }, cache: "no-store" });
  return { ok: res.ok, status: res.status, text: await res.text() };
}

async function main() {
  console.log(dryRun ? "IndexNow DRY RUN: nothing will be sent.\n" : "IndexNow submission\n");

  // 1. Read the live sitemap.
  const sitemap = await get(SITEMAP);
  if (!sitemap.ok) fail(`Could not read ${SITEMAP} (HTTP ${sitemap.status}).`);
  const urls = [...sitemap.text.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
  if (urls.length === 0) fail(`No <loc> URLs found in ${SITEMAP}.`);
  const offSite = urls.filter((u) => new URL(u).host !== new URL(SITE).host);
  if (offSite.length) fail(`Sitemap has URLs on another host:\n  ${offSite.join("\n  ")}`);
  console.log(`✓ Sitemap: ${urls.length} URLs`);
  for (const u of urls) console.log(`    ${u}`);

  // 2. Check the key file is live and holds the key.
  const keyFile = await get(KEY_LOCATION);
  const keyLive = keyFile.ok && keyFile.text.trim() === KEY;
  if (keyLive) {
    console.log(`✓ Key file is live: ${KEY_LOCATION}`);
  } else {
    const why = keyFile.ok ? "it does not contain the key" : `HTTP ${keyFile.status}`;
    if (!dryRun) fail(`Key file not live at ${KEY_LOCATION} (${why}). Deploy first, then run again.`);
    console.log(`! Key file not live yet at ${KEY_LOCATION} (${why}). A real run would stop here.`);
  }

  // 3. Send (or show) the request.
  const body = { host: new URL(SITE).host, key: KEY, keyLocation: KEY_LOCATION, urlList: urls };
  if (dryRun) {
    console.log(`\nWould POST to ${ENDPOINT}:\n${JSON.stringify(body, null, 2)}\n`);
    return;
  }

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
  });
  const meaning = {
    200: "OK, URLs submitted.",
    202: "Accepted. The key is still being validated; this is normal the first time.",
    400: "Bad request: the request format is invalid.",
    403: "Forbidden: the key was not found or does not match the key file.",
    422: "Unprocessable: a URL does not belong to the host, or the key does not match.",
    429: "Too many requests: wait a while before submitting again.",
  }[res.status] ?? "Unexpected response.";
  if (res.status === 200 || res.status === 202) {
    console.log(`\n✓ IndexNow answered HTTP ${res.status}: ${meaning}\n`);
  } else {
    fail(`IndexNow answered HTTP ${res.status}: ${meaning}\n${await res.text()}`);
  }
}

main().catch((err) => fail(err.message));
