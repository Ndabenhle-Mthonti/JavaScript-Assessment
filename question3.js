
function greetingBot(name, isMorning) {
  return isMorning ? `Good morning, ${name}!` : `Hello, ${name}!`;
}


console.log(greetingBot("Ndabenhle", true));
console.log(greetingBot("Thabiso", false));
console.log(greetingBot("Londa", true));
console.log(greetingBot("Thabo", false));