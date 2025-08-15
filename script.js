//variables
let btn = document.querySelector("#new-quote");
let quote = document.querySelector(".qoute");
let person = document.querySelector(".person");
const quotes = [
  {
    quote: "Be the change that you wish to see in the world.",
    person: "Mahatma Gandhi",
  },
  {
    quote: "In the middle of every difficulty lies opportunity.",
    person: "Albert Einstein",
  },
  {
    quote:
      "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    person: "Winston Churchill",
  },
  {
    quote: "The only thing we have to fear is fear itself.",
    person: "Franklin D. Roosevelt",
  },
  {
    quote: "Imagination is more important than knowledge.",
    person: "Albert Einstein",
  },
  {
    quote: "I have not failed. I've just found 10,000 ways that won't work.",
    person: "Thomas Edison",
  },
  {
    quote: "The journey of a thousand miles begins with one step.",
    person: "Lao Tzu",
  },
  {
    quote: "You miss 100% of the shots you don’t take.",
    person: "Wayne Gretzky",
  },
  {
    quote: "Life is what happens when you're busy making other plans.",
    person: "John Lennon",
  },
  {
    quote: "Injustice anywhere is a threat to justice everywhere.",
    person: "Martin Luther King Jr.",
  },
  {
    quote: "That which does not kill us makes us stronger.",
    person: "Friedrich Nietzsche",
  },
  {
    quote: "Do what you can, with what you have, where you are.",
    person: "Theodore Roosevelt",
  },
  {
    quote: "If you tell the truth, you don't have to remember anything.",
    person: "Mark Twain",
  },
  {
    quote: "It always seems impossible until it is done.",
    person: "Nelson Mandela",
  },
];

btn.addEventListener("click", function () {
  let random = Math.floor(Math.random() * quotes.length);
  quote.innerText = quotes[random].quote;
  person.innerText = quotes[random].person;
});
