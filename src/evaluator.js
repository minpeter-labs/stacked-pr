const BINARY_OPS = {
  add: (a, b) => a + b,
  sub: (a, b) => a - b,
  mul: (a, b) => a * b,
  div: (a, b) => {
    if (b === 0) throw new RangeError("division by zero");
    return a / b;
  },
};

/** Walk the AST and fold it down to a number. */
export function evaluateNode(node) {
  switch (node.kind) {
    case "literal":
      return node.value;
    case "neg":
      return -evaluateNode(node.operand);
    case "add":
    case "sub":
    case "mul":
    case "div":
      return BINARY_OPS[node.kind](
        evaluateNode(node.left),
        evaluateNode(node.right),
      );
    default:
      throw new TypeError(`unknown node kind: ${node.kind}`);
  }
}
