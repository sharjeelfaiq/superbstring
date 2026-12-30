const assert = require("node:assert/strict");
const test = require("node:test");

const superbString = require("../dist/index.js");

test("splitString replaces delimiters with newlines", () => {
  assert.equal(superbString.splitString("Hello World", " "), "Hello\nWorld");
  assert.equal(superbString.splitString("a,b,c", ","), "a\nb\nc");
  assert.equal(superbString.splitString(""), "");
});

test("joinString replaces newline characters with spaces", () => {
  assert.equal(superbString.joinString("Hello\nWorld"), "Hello World");
  assert.equal(superbString.joinString(""), "");
});

test("duplicate repeats strings and preserves native repeat errors", () => {
  assert.equal(superbString.duplicate("ha", 3), "hahaha");
  assert.equal(superbString.duplicate("ha"), "haha");
  assert.equal(superbString.duplicate("ha", 0), "");
  assert.throws(() => superbString.duplicate("ha", -1), RangeError);
});

test("reverse reverses UTF-16 code units", () => {
  assert.equal(superbString.reverse("hello"), "olleh");
  assert.equal(superbString.reverse(""), "");
  assert.equal(superbString.reverse("a🙂"), "\ude42\ud83da");
});

test("slugify lowercases, hyphenates spaces, and removes punctuation", () => {
  assert.equal(superbString.slugify("Hello, World!"), "hello-world");
  assert.equal(superbString.slugify("Already-slugged"), "already-slugged");
  assert.equal(superbString.slugify("Hello   World"), "hello-world");
  assert.equal(superbString.slugify("  Hello World  "), "hello-world");
  assert.equal(superbString.slugify("Café Münster"), "cafe-munster");
  assert.equal(superbString.slugify("a\tb"), "a-b");
  assert.equal(superbString.slugify("foo_bar"), "foo-bar");
  assert.equal(superbString.slugify("2020\u20132024"), "2020-2024");
  assert.equal(superbString.slugify("a\u2014b"), "a-b");
  assert.equal(superbString.slugify("and/or"), "and-or");
  assert.equal(superbString.slugify("a--!@#--b"), "a-b");
  assert.equal(superbString.slugify("日本語"), "");
  assert.equal(superbString.slugify("---"), "");
  assert.equal(superbString.slugify(""), "");

  for (const sample of [
    "Hello, World!",
    "  Hello   World  ",
    "Café Münster",
    "a\tb",
    "foo_bar",
    "2020\u20132024",
    "a\u2014b",
    "and/or",
    "a--!@#--b",
    "日本語",
    "---",
    "",
  ]) {
    const result = superbString.slugify(sample);
    assert.ok(result === "" || superbString.isSlug(result), `expected valid slug for ${JSON.stringify(sample)}, got ${JSON.stringify(result)}`);
  }
});

test("truncate returns a substring up to the requested length", () => {
  assert.equal(superbString.truncate("Big Cat lives in the Jungle", 13), "Big Cat lives");
  assert.equal(superbString.truncate("hello", 10), "hello");
  assert.equal(superbString.truncate("hello", -1), "");
});

test("alphabetize sorts words with localeCompare", () => {
  assert.equal(
    superbString.alphabetize("Welcome to the world of JavaScript!"),
    "JavaScript! of the to Welcome world"
  );
  assert.equal(superbString.alphabetize(""), "");
});

test("zalgo preserves spaces and includes original characters", () => {
  const result = superbString.zalgo("ab cd");
  assert.match(result, /^a.*b.* c.*d.*/u);
});

test("rotate13Deg applies ROT13 to letters only", () => {
  assert.equal(superbString.rotate13Deg("Hello World!"), "Uryyb Jbeyq!");
  assert.equal(superbString.rotate13Deg("Uryyb Jbeyq!"), "Hello World!");
  assert.equal(superbString.rotate13Deg("123!?"), "123!?");
});

test("addPrefix and addSuffix concatenate strings", () => {
  assert.equal(superbString.addPrefix("world", "hello "), "hello world");
  assert.equal(superbString.addSuffix("hello", " world"), "hello world");
  assert.equal(superbString.addPrefix("", "x"), "x");
  assert.equal(superbString.addSuffix("", "x"), "x");
});

test("getDummyText returns stable placeholder text", () => {
  const text = superbString.getDummyText();
  assert.equal(typeof text, "string");
  assert.ok(text.startsWith("Lorem ipsum dolor sit amet"));
  assert.ok(text.length > 100);
});

test("getRandomCharacters returns requested length from documented character set", () => {
  assert.equal(superbString.getRandomCharacters(0), "");
  assert.equal(superbString.getRandomCharacters(-1), "");
  const result = superbString.getRandomCharacters(30);
  assert.equal(result.length, 30);
  assert.match(result, /^[A-Za-z0-9\-!%*~`()\[\]{}<>_]+$/);
});
