export function tokenizer(input) {
  let current = 0;

  // creating an arry to push token into
  let tokens = [];
  // We start by creating a `while` loop where we are setting up our `current`
  // variable to be incremented as much as we want `inside` the loop.
  //
  // We do this because we may want to increment `current` many times within a
  // single loop because our tokens can be any length.
  while (current < input.length) {
    //we are storing the character into the 'input'
    let char = input[current];

    //after this we check for the open parenthesis
    if (char === "(") {
      tokens.push({
        type: "paren",
        value: "(",
      });

      current++;
      continue;
    }
    if (char === ")") {
      tokens.push({
        type: "paren",
        value: ")",
      });
      current++;
      continue;
    }
  }
}
