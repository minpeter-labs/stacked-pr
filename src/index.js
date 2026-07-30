import { parse } from "./parser.js";
import { evaluateNode } from "./evaluator.js";

/**
 * Evaluate an arithmetic expression.
 * @param {string} source e.g. "2 * (3 + 4)"
 * @returns {number}
 */
export function evaluate(source) {
  return evaluateNode(parse(source));
}
