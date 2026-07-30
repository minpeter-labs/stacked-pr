import assert from "node:assert/strict";
import test from "node:test";
import { evaluate } from "../src/index.js";
import { tokenize } from "../src/tokenizer.js";

test("tokenizes numbers and operators", () => {
  assert.deepEqual(tokenize("1+2"), [
    { type: "number", value: 1 },
    { type: "plus" },
    { type: "number", value: 2 },
    { type: "eof" },
  ]);
});

test("respects operator precedence", () => {
  assert.equal(evaluate("2 + 3 * 4"), 14);
});

test("respects parentheses", () => {
  assert.equal(evaluate("2 * (3 + 4)"), 14);
});

test("handles unary minus and decimals", () => {
  assert.equal(evaluate("-2.5 * 4"), -10);
});

test("rejects division by zero", () => {
  assert.throws(() => evaluate("1 / 0"), RangeError);
});

test("rejects malformed input", () => {
  assert.throws(() => evaluate("1 +"), SyntaxError);
  assert.throws(() => evaluate("1 $ 2"), SyntaxError);
});
