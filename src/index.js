function displayPoem(response) {
  let loading = document.querySelector("#loading");

  loading.classList.add("fade-out");

  loading.addEventListener("animationend", function hideLoading() {
    loading.style.display = "none";
    loading.removeEventListener("animationend", hideLoading);
  });

  new Typewriter("#poem-text", {
    strings: [response.data.answer],
    autoStart: true,
    delay: 60,
    cursor: "",
    loop: false,
  });
}

function generatePoem(event) {
  event.preventDefault();

  let instructionsInput = document.querySelector("#instructionsInput");
  let instructions = instructionsInput.value;

  let poemElement = document.querySelector("#poem");
  poemElement.classList.remove("hidden");

  let loading = document.querySelector("#loading");
  loading.classList.remove("fade-out");
  loading.style.display = "block";

  let poemText = document.querySelector("#poem-text");
  poemText.innerHTML = "";

  let apiKey = "t0da92baba343cd544ba68bf04f77ao7";
  let prompt = `Generate a poem about ${instructions}`;
  let context = `You are a poem expert, you love writing various poem genres and subjects. Your mission is to write poems in basic HTML and be sure to use the users instructions.`;

  let apiURL = `https://api.shecodes.io/ai/v1/generate?prompt=${encodeURIComponent(prompt)}&context=${encodeURIComponent(context)}&key=${apiKey}`;

  axios.get(apiURL).then(displayPoem);
}

let poemFormElement = document.querySelector("#poem-generator-form");
poemFormElement.addEventListener("submit", generatePoem);
