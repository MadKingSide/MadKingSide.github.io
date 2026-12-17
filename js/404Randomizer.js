const visitors = [
  {
    name: "Alexandre",
    message: "While this is a 404 not found page, I'd say that you found the perfect candidate."
  },
  {
    name: "Erick",
    message: "I borrowed a suit from raphael and i got lost while returning it. Are you lost too?"
  },
  {
    name: "Isaac",
    message: "'Why am i here?' Why are YOU here?"
  },
  {
    name: "Kenza",
    message: "Are you lost? I'm lost too!"
  },
  {
    name: "Keven",
    message: "We are so fucking lost I'd think we're in a 404 page."
  },
  {
    name: "Kristy",
    message: "Euh, where are we? Why is this page so empty?"
  },
  {
    name: "Micheal_Ihab",
    message: "I don't know where we are but watch my back and I'll watch yours."
  },
  {
    name: "Pierre-luc",
    message: "This page went for a coffee break... grab yourself a cup while we look for it!"
  },
  {
    name: "Raphael",
    message: "Even I can see you're lost while being half-blind."
  },
  {
    name: "Samuel",
    message: "I'm [missing] my [404] right now."
  },
  {
    name: "Sitmonternna",
    message: "Hi! Who are you? Are you lost too?"
  },
  {
    name: "Victor",
    message: "What are you doing? You're not supposed to be here."
  }
];

const image = document.querySelector(".img404");
const text = document.querySelector(".text404");

if (!image || !text) {
  console.error("The 404 page is missing its image or message element.");
} else {
  const visitor = visitors[Math.floor(Math.random() * visitors.length)];
  image.src = `/Assets/404Peeps/${visitor.name}.jpg`;
  image.alt = visitor.name;
  text.textContent = visitor.message;
}
