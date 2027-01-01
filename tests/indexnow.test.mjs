import test from "node:test";
import assert from "node:assert/strict";
import { onSuccess } from "../plugins/indexnow/index.js";
const key = "c32ca25847f94ad49fb7f8ba86742f2c";
const home = "https://dineshpatel.dpdns.org/";

test("IndexNow skips deploy previews and unchanged commits, checks live key and submits canonical URL", async () => {
  const originalFetch = globalThis.fetch;
  const originals = { CONTEXT: process.env.CONTEXT, COMMIT_REF: process.env.COMMIT_REF, CACHED_COMMIT_REF: process.env.CACHED_COMMIT_REF };
  const calls = [];
  let keyBody = key;
  globalThis.fetch = async (url, options) => {
    calls.push({ url, options });
    if (url === home + key + ".txt") return new Response(keyBody);
    if (url === home) return new Response("homepage");
    return new Response(null, { status: 202 });
  };
  try {
    process.env.CONTEXT = "deploy-preview";
    await onSuccess();
    assert.equal(calls.length, 0);
    process.env.CONTEXT = "production";
    process.env.COMMIT_REF = "a".repeat(40);
    process.env.CACHED_COMMIT_REF = process.env.COMMIT_REF;
    await onSuccess();
    assert.equal(calls.length, 0);
    delete process.env.CACHED_COMMIT_REF;
    keyBody = "wrong";
    await onSuccess();
    assert.equal(calls.length, 1);
    calls.length = 0;
    keyBody = key;
    await onSuccess();
    assert.equal(calls.length, 3);
    assert.equal(calls[2].url, "https://api.indexnow.org/indexnow");
    assert.equal(calls[2].options.method, "POST");
    assert.deepEqual(JSON.parse(calls[2].options.body), {
      host: "dineshpatel.dpdns.org", key, keyLocation: home + key + ".txt", urlList: [home],
    });
  } finally {
    globalThis.fetch = originalFetch;
    for (const [name, value] of Object.entries(originals)) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  }
});
