const assert = require("node:assert/strict");
const test = require("node:test");

const superbString = require("../dist/index.js");

test("base64 helpers encode, decode, and compare ASCII strings", () => {
  const encoded = superbString.base64Encode("The quick brown fox.");
  assert.equal(encoded, "VGhlIHF1aWNrIGJyb3duIGZveC4=");
  assert.equal(superbString.base64Decode(encoded), "The quick brown fox.");
  assert.equal(superbString.compare("The quick brown fox.", encoded), true);
  assert.equal(superbString.compare("different", encoded), false);
  assert.equal(superbString.compare("anything", "not valid base64"), false);
});

test("base64 helpers handle UTF-8 text and match Buffer", () => {
  assert.equal(superbString.base64Encode("é"), "w6k=");
  assert.equal(superbString.base64Decode("w6k="), "é");
  assert.doesNotThrow(() => superbString.base64Encode("日本"));

  const samples = ["", "café naïve", "日本", "こんにちは", "Hello 🌍🚀✨", "a🙂b"];
  for (const sample of samples) {
    const expected = Buffer.from(sample, "utf8").toString("base64");
    const encoded = superbString.base64Encode(sample);
    assert.equal(encoded, expected);
    assert.equal(superbString.base64Decode(encoded), sample);
    assert.equal(superbString.compare(sample, encoded), true);
  }
});

test("base64 helpers handle large UTF-8 strings without call-stack errors", () => {
  const unit = "Hello café 日本 🌍 ";
  const large = unit.repeat(7000);
  assert.ok(large.length > 100000);

  const expected = Buffer.from(large, "utf8").toString("base64");
  const encoded = superbString.base64Encode(large);
  assert.equal(encoded, expected);
  assert.equal(superbString.base64Decode(encoded), large);
  assert.equal(superbString.compare(large, encoded), true);
});

test("base64Decode throws and compare returns false for invalid UTF-8 bytes", () => {
  const invalidUtf8 = [
    Buffer.from([0xff]).toString("base64"),
    Buffer.from([0xff, 0xfe]).toString("base64"),
    Buffer.from([0xc3]).toString("base64"),
  ];

  for (const encoded of invalidUtf8) {
    assert.throws(() => superbString.base64Decode(encoded), TypeError);
    assert.equal(superbString.compare("\uFFFD", encoded), false);
    assert.equal(superbString.compare("", encoded), false);
  }
  assert.equal(superbString.compare("anything", "!!!!"), false);
});

test("base64 helpers preserve a leading BOM", () => {
  const input = "\uFEFFhello";
  const encoded = superbString.base64Encode(input);
  assert.equal(encoded, Buffer.from(input, "utf8").toString("base64"));
  assert.equal(superbString.base64Decode(encoded), input);
  assert.equal(superbString.compare(input, encoded), true);
  assert.equal(superbString.compare("hello", encoded), false);
});

test("base64 helpers replace lone surrogates matching Buffer", () => {
  const samples = ["\uD800", "\uDC00", "a\uD800b", "a\uDC00b", "\uD800\uD800"];
  for (const sample of samples) {
    const buf = Buffer.from(sample, "utf8");
    const encoded = superbString.base64Encode(sample);
    assert.equal(encoded, buf.toString("base64"));
    assert.equal(superbString.base64Decode(encoded), buf.toString("utf8"));
    assert.equal(superbString.compare(sample, encoded), false);
    assert.equal(superbString.compare(buf.toString("utf8"), encoded), true);
  }
});

test("base64Decode throws for malformed base64", () => {
  assert.throws(() => superbString.base64Decode("!!!!"));
});

test("URI helpers encode, decode, and preserve native malformed URI errors", () => {
  const encoded = superbString.encodeUri("https://example.com/Hello, World!");
  assert.equal(encoded, "https://example.com/Hello,%20World!");
  assert.equal(superbString.decodeUri(encoded), "https://example.com/Hello, World!");
  assert.throws(() => superbString.decodeUri("%E0%A4%A"), URIError);
});
