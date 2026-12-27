// Run: node --test lib/businessCheck.test.mjs
import assert from "node:assert/strict";
import test from "node:test";
import { checksFor, readResults } from "./businessCheck.ts";

test("one exact match", () => {
  const [b] = readResults({ place_results: { place_id: "p1", title: "Cafe", type: ["Cafe", "Bakery"], rating: 4.4, reviews: 80, phone: "1", website: "https://a.in", hours: [{ monday: "9-5" }] } });
  assert.equal(b.kind, "Cafe");
  assert.ok(checksFor(b).every((c) => c.ok));
});
test("a list, at most five, without rows that have no id", () => {
  const rows = Array.from({ length: 8 }, (_, i) => ({ place_id: i ? `p${i}` : "", title: `Shop ${i}` }));
  const list = readResults({ local_results: rows });
  assert.deepEqual(list.map((b) => b.id), ["p1", "p2", "p3", "p4", "p5"]);
  assert.ok(checksFor(list[0]).every((c) => !c.ok));
});
test("unsafe links and empty answers", () => {
  assert.equal(readResults({ place_results: { place_id: "p", title: "x", website: "javascript:alert(1)" } })[0].website, "");
  assert.deepEqual(readResults({}), []);
  assert.deepEqual(readResults(null), []);
});
