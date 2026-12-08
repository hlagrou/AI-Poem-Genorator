function generatePoem(event) {
  event.preventDefault();

  let poembox = document.querySelector("#poem");

  new Typewriter("#poem", {
    strings: ["La tombe dit a la rose"],
    autoStart: true,
    delay: 1,
    cursor: "",
  });
}
let poemFormElement = document.querySelector("#poem-generator-form");
poemFormElement.addEventListener("submit", generatePoem);

let instructionsInput = document.querySelector(".instructions");
let instructions = instructionsInput.value;
