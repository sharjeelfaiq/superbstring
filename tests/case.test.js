const assert = require("node:assert/strict");
const test = require("node:test");

const superbString = require("../dist/index.js");

test("case conversion helpers handle spaces, separators, numbers, and empty strings", () => {
  assert.equal(superbString.camelCase("hello world"), "helloWorld");
  assert.equal(superbString.camelCase("  user-id_value 42  "), "userIdValue42");
  assert.equal(superbString.camelCase("AlreadyMixed_value"), "alreadyMixedValue");
  assert.equal(superbString.camelCase(""), "");

  assert.equal(superbString.pascalCase("hello world"), "HelloWorld");
  assert.equal(superbString.pascalCase("user-id_value 42"), "UserIdValue42");
  assert.equal(superbString.pascalCase(""), "");

  assert.equal(superbString.snakeCase("hello world"), "hello_world");
  assert.equal(superbString.snakeCase("user-id value_42"), "user_id_value_42");
  assert.equal(superbString.snakeCase("Hello, World!"), "hello_world");
  assert.equal(superbString.snakeCase(""), "");

  assert.equal(superbString.kebabCase("hello world"), "hello-world");
  assert.equal(superbString.kebabCase("user_id value-42"), "user-id-value-42");
  assert.equal(superbString.kebabCase("Hello, World!"), "hello-world");
  assert.equal(superbString.kebabCase(""), "");

  assert.equal(superbString.titleCase("hello world"), "Hello World");
  assert.equal(superbString.titleCase("user-id_value 42"), "User Id Value 42");
  assert.equal(superbString.titleCase("hello, world!"), "Hello World");
  assert.equal(superbString.titleCase(""), "");

  assert.equal(superbString.capitalize("hello world"), "Hello world");
  assert.equal(superbString.capitalize("h"), "H");
  assert.equal(superbString.capitalize(""), "");
});

test("case-string migration helpers convert predictable text cases", () => {
  assert.equal(superbString.lowerCase("Hello WORLD 123!"), "hello world 123!");
  assert.equal(superbString.upperCase("Hello world 123!"), "HELLO WORLD 123!");
  assert.equal(superbString.lowerCase(""), "");
  assert.equal(superbString.upperCase(""), "");

  assert.equal(superbString.constantCase("User profile-title_42"), "USER_PROFILE_TITLE_42");
  assert.equal(superbString.pascalSnakeCase("User profile-title_42"), "User_Profile_Title_42");
  assert.equal(superbString.trainCase("user profile-title_42"), "User-Profile-Title-42");
  assert.equal(superbString.dotCase("User profile-title_42"), "user.profile.title.42");
  assert.equal(superbString.pathCase("User profile-title_42"), "user/profile/title/42");
  assert.equal(superbString.constantCase(""), "");
  assert.equal(superbString.pascalSnakeCase(""), "");
  assert.equal(superbString.trainCase(""), "");
  assert.equal(superbString.dotCase(""), "");
  assert.equal(superbString.pathCase(""), "");
});

test("case-string migration helpers transform character casing", () => {
  assert.equal(superbString.invertCase("AbC 123!"), "aBc 123!");
  assert.equal(superbString.toggleCase("hello WORLD 123"), "hELLO wORLD 123");
  assert.equal(superbString.alternateCase1("hello world!"), "HeLlO WoRlD!");
  assert.equal(superbString.alternateCase2("hello world!"), "hElLo wOrLd!");
  assert.equal(superbString.reverseTitleCase("The quick brown fox"), "thE quicK browN foX");
  assert.equal(superbString.invertCase(""), "");
  assert.equal(superbString.toggleCase(""), "");
  assert.equal(superbString.alternateCase1(""), "");
  assert.equal(superbString.alternateCase2(""), "");
  assert.equal(superbString.reverseTitleCase(""), "");
});

test("case-string migration helpers normalize existing case styles", () => {
  assert.equal(superbString.noCase("userProfileTitle"), "user profile title");
  assert.equal(superbString.noCase("user-profile_title.test"), "user profile title test");
  assert.equal(superbString.noCase("User Profile Title"), "user profile title");
  assert.equal(superbString.noCase(""), "");

  assert.equal(superbString.sentenceCase("hELLO WORLD. tHIS is A TEST!"), "Hello world. This is a test!");
  assert.equal(superbString.sentenceCase("already sentence case."), "Already sentence case.");
  assert.equal(superbString.sentenceCase("no punctuation here"), "No punctuation here");
  assert.equal(
    superbString.sentenceCase("visit example.com or open index.js. thanks"),
    "Visit example.com or open index.js. Thanks"
  );
  assert.equal(superbString.sentenceCase("ÉLAN VITAL. ÉTÉ."), "Élan vital. Été.");
  assert.equal(superbString.sentenceCase(""), "");
});

test("case helpers split camelCase, acronyms, digits, and Unicode words", () => {
  assert.equal(superbString.snakeCase("userProfileTitle"), "user_profile_title");
  assert.equal(superbString.camelCase("userProfileTitle"), "userProfileTitle");
  assert.equal(superbString.pascalCase("userProfileTitle"), "UserProfileTitle");
  assert.equal(superbString.kebabCase("userProfileTitle"), "user-profile-title");
  assert.equal(superbString.titleCase("userProfileTitle"), "User Profile Title");
  assert.equal(superbString.constantCase("userProfileTitle"), "USER_PROFILE_TITLE");
  assert.equal(superbString.pascalSnakeCase("userProfileTitle"), "User_Profile_Title");
  assert.equal(superbString.trainCase("userProfileTitle"), "User-Profile-Title");
  assert.equal(superbString.dotCase("userProfileTitle"), "user.profile.title");
  assert.equal(superbString.pathCase("userProfileTitle"), "user/profile/title");

  assert.equal(superbString.snakeCase("XMLHttpRequest"), "xml_http_request");
  assert.equal(superbString.camelCase("XMLHttpRequest"), "xmlHttpRequest");
  assert.equal(superbString.noCase("XMLHttpRequest"), "xml http request");

  assert.equal(superbString.camelCase("Über uns"), "überUns");
  assert.equal(superbString.snakeCase("Über uns"), "über_uns");
  assert.equal(superbString.noCase("Über uns"), "über uns");
  assert.equal(superbString.camelCase("caféLatte"), "caféLatte");
  assert.equal(superbString.snakeCase("caféLatte"), "café_latte");

  // Digits stay attached to the preceding word; standalone digit groups stay separate.
  assert.equal(superbString.snakeCase("v2Api"), "v2_api");
  assert.equal(superbString.snakeCase("HTTP2Server"), "http2_server");
  assert.equal(superbString.camelCase("fooBar2Baz"), "fooBar2Baz");

  // Idempotency on converted outputs.
  const samples = ["userProfileTitle", "XMLHttpRequest", "Über uns", "v2Api", "foo_bar-baz"];
  const converters = [
    superbString.camelCase,
    superbString.pascalCase,
    superbString.snakeCase,
    superbString.kebabCase,
    superbString.titleCase,
    superbString.constantCase,
    superbString.pascalSnakeCase,
    superbString.trainCase,
    superbString.dotCase,
    superbString.pathCase,
    superbString.noCase,
  ];
  for (const sample of samples) {
    for (const fn of converters) {
      const once = fn(sample);
      assert.equal(fn(once), once, `${fn.name}(${sample})`);
    }
  }
});
