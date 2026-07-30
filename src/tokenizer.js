const SINGLE_CHAR_TOKENS = {
  "+": "plus",
  "-": "minus",
  "*": "star",
  "/": "slash",
  "(": "lparen",
  ")": "rparen",
};

/**
 * Turn an arithmetic expression into a flat list of tokens.
 * @param {string} source
 * @returns {{type: string, value?: number}[]}
 */
export function tokenize(source) {
  const tokens = [];
  let i = 0;

  while (i < source.length) {
    const char = source[i];

    if (char === " " || char === "\t" || char === "\n") {
      i += 1;
      continue;
    }

    const single = SINGLE_CHAR_TOKENS[char];
    if (single !== undefined) {
      tokens.push({ type: single });
      i += 1;
      continue;
    }

    if (char >= "0" && char <= "9") {
      let end = i;
      while (end < source.length && /[0-9.]/.test(source[end])) end += 1;
      const raw = source.slice(i, end);
      const value = Number(raw);
      if (Number.isNaN(value)) throw new SyntaxError(`bad number: ${raw}`);
      tokens.push({ type: "number", value });
      i = end;
      continue;
    }

    throw new SyntaxError(`unexpected character '${char}' at index ${i}`);
  }

  tokens.push({ type: "eof" });
  return tokens;
}
