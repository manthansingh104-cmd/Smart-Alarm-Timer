const nameInput = document.querySelector("#name");
const delayInput = document.querySelector("#delay");
const button = document.querySelector("#set-alarm");
const output = document.querySelector("#output");

function alarm(person, delay) {
  return new Promise((resolve, reject) => {
    if (!person) {
      reject("Name cannot be empty");
      return;
    }

    if (isNaN(delay) || delay <= 0) {
      reject("Delay must be a positive number");
      return;
    }

    setTimeout(() => {
      resolve(`⏰ Wake up, ${person}!`);
    }, delay);
  });
}

button.addEventListener("click", async () => {
  output.textContent = "⏳ Setting alarm...";
  button.disabled = true;

  try {
    const message = await alarm(
      nameInput.value.trim(),
      Number(delayInput.value)
    );
    output.textContent = message;
  } catch (error) {
    output.textContent = "❌ " + error;
  } finally {
    button.disabled = false;
  }
});