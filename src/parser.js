import { tokenize } from "./tokenizer.js";

/**
 * Recursive-descent parser producing a small AST.
 * grammar:
 *   expr   -> term (("+" | "-") term)*
 *   term   -> unary (("*" | "/") unary)*
 *   unary  -> "-" unary | primary
 *   primary-> number | "(" expr ")"
 */
export function parse(source) {
  const tokens = tokenize(source);
  let pos = 0;

  const peek = () => tokens[pos];
  const eat = (type) => {
    if (peek().type !== type) {
      throw new SyntaxError(`expected ${type} but found ${peek().type}`);
    }
    return tokens[pos++];
  };

  function expr() {
    let node = term();
    while (peek().type === "plus" || peek().type === "minus") {
      const op = tokens[pos++].type === "plus" ? "add" : "sub";
      node = { kind: op, left: node, right: term() };
    }
    return node;
  }

  function term() {
    let node = unary();
    while (peek().type === "star" || peek().type === "slash") {
      const op = tokens[pos++].type === "star" ? "mul" : "div";
      node = { kind: op, left: node, right: unary() };
    }
    return node;
  }

  function unary() {
    if (peek().type === "minus") {
      pos += 1;
      return { kind: "neg", operand: unary() };
    }
    return primary();
  }

  function primary() {
    if (peek().type === "number") {
      return { kind: "literal", value: eat("number").value };
    }
    eat("lparen");
    const inner = expr();
    eat("rparen");
    return inner;
  }

  const tree = expr();
  eat("eof");
  return tree;
}
