// Run: node --test lib/blogLinks.test.mjs
import assert from "node:assert/strict";
import test from "node:test";
import { describesArticle, dropDeadLinks } from "./blogLinks.ts";

test("only links to missing posts become text", () => {
  const here = new Set(["a-post"]), cut = (h) => dropDeadLinks(h, here);
  assert.equal(cut('<p><a href="/blog/a-post">A</a> <a class="x" href="/blog/gone" target="_blank"><b>B</b></a></p>'), '<p><a href="/blog/a-post">A</a> <b>B</b></p>');
  assert.equal(cut('<a href="https://www.allchat.in/blog/gone#x">C</a><a href="https://allchat.in/blogs/a-post?y=1">D</a>'), 'C<a href="https://allchat.in/blogs/a-post?y=1">D</a>');
  for (const same of ['<a href="/blog">Blog</a>', '<a href="/pricing">P</a><a href="/blog/a-post">A</a>', '<a href="https://other.com/blog/gone">O</a>', '<a name="q">Q</a> text']) assert.equal(cut(same), same);
});
test("sees article facts", () => {
  assert.ok(describesArticle('{"@type": "BlogPosting"}') && describesArticle('{"@type":["Thing","Article"]}'));
  assert.ok(!describesArticle('{"@type":"FAQPage","name":"Article"}') && !describesArticle(""));
});
