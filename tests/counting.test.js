const assert = require("node:assert/strict");
const test = require("node:test");

const superbString = require("../dist/index.js");

test("counting helpers return predictable basic counts", () => {
  assert.equal(superbString.wordCount("Hello, world! 123"), 3);
  assert.equal(superbString.wordCount("  multiple   spaces_and-hyphens  "), 4);
  assert.equal(superbString.wordCount("userName"), 1);
  assert.equal(superbString.wordCount(""), 0);

  assert.equal(superbString.charCount("hello"), 5);
  assert.equal(superbString.charCount("a🙂"), 2);
  assert.equal(superbString.charCount(""), 0);

  assert.equal(superbString.sentenceCount("One. Two! Three?"), 3);
  assert.equal(superbString.sentenceCount("Wait... really?! Yes."), 3);
  assert.equal(superbString.sentenceCount("No ending punctuation"), 0);
  assert.equal(superbString.sentenceCount(""), 0);
});

test("isSlug validates lowercase URL slug format", () => {
  assert.equal(superbString.isSlug("hello-world-123"), true);
  assert.equal(superbString.isSlug("hello"), true);
  assert.equal(superbString.isSlug(""), false);
  assert.equal(superbString.isSlug("Hello-world"), false);
  assert.equal(superbString.isSlug("-hello"), false);
  assert.equal(superbString.isSlug("hello-"), false);
  assert.equal(superbString.isSlug("hello--world"), false);
  assert.equal(superbString.isSlug("hello_world"), false);
  assert.equal(superbString.isSlug("hello world"), false);
});
