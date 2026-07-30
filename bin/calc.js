#!/usr/bin/env node
import { evaluate } from "../src/index.js";

const source = process.argv.slice(2).join(" ").trim();

if (!source) {
  console.error("usage: calc <expression>");
  process.exit(64);
}

try {
  console.log(String(evaluate(source)));
} catch (error) {
  console.error(`error: ${error.message}`);
  process.exit(65);
}
