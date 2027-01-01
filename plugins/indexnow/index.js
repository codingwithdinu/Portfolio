import { execFileSync } from "node:child_process";

const host = "dineshpatel.dpdns.org";
const homepage = "https://" + host + "/";
const key = "c32ca25847f94ad49fb7f8ba86742f2c";
const keyLocation = homepage + key + ".txt";

// Skip known non-content changes; if history is unavailable, notify once per deploy.
function hasRelevantChanges(env) {
  const previous = env.CACHED_COMMIT_REF;
  const current = env.COMMIT_REF;
  if (!previous || !current) return true;
  if (previous === current) return false;
  if (![previous, current].every((ref) => /^[a-f0-9]{40}$/i.test(ref))) return true;
  try {
    const paths = execFileSync("git", ["diff", "--name-only", previous, current], {
      encoding: "utf8",
      timeout: 5000,
    }).split("\n");
    return paths.some((path) => /^(src\/|public\/|plugins\/indexnow\/|netlify\.toml$|next\.config\.|package(?:-lock)?\.json$)/.test(path));
  } catch {
    return true;
  }
}

async function onSuccess() {
  if (process.env.CONTEXT !== "production" || !hasRelevantChanges(process.env)) {
    console.log("[IndexNow] Skipped: preview or no relevant changes.");
    return;
  }
  try {
    const verification = await fetch(keyLocation, {
      redirect: "error",
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    });
    if (!verification.ok || (await verification.text()) !== key) {
      throw new Error("Production key file is unavailable or does not match.");
    }
    const page = await fetch(homepage, {
      redirect: "error",
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    });
    if (!page.ok) throw new Error("Production homepage is unavailable.");
    if (page.body) await page.body.cancel();

    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host, key, keyLocation, urlList: [homepage] }),
      signal: AbortSignal.timeout(10000),
    });
    if (![200, 202].includes(response.status)) {
      throw new Error("Submission returned HTTP " + response.status);
    }
    console.log("[IndexNow] Homepage notification accepted (HTTP " + response.status + ").");
  } catch (error) {
    console.warn("[IndexNow] Submission not confirmed: " + error.message);
    // Search-engine notification is best-effort and must not fail a live deploy.
  }
}

export { onSuccess };
