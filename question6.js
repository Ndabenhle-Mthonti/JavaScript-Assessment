const rows = 5;

for (let i = 1; i <= rows; i++) {
  let spaces = " ".repeat(rows - i);  // leading spaces
  let stars  = "* ".repeat(2 * i - 1); // odd number of stars
  console.log(spaces + stars);
}