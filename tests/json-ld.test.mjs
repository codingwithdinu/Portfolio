import test from 'node:test';
import assert from 'node:assert/strict';
import { serializeJsonLd } from '../src/lib/json-ld.ts';

test('script injection is escaped and values round-trip', () => {
  const payload = { name: '</script><script>alert(1)</script>', nested: ['<tag>', 'Dinesh & Patel', 'Unicode: नमस्ते'] };
  const encoded = serializeJsonLd(payload);
  assert.equal(encoded.includes('<'), false);
  assert.ok(encoded.includes('\\u003c'));
  assert.deepEqual(JSON.parse(encoded), payload);
});
