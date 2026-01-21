const root = document.querySelector(":root");
const input = document.getElementById("input");
const main = document.querySelector("main");

const allowedKeys = [
  "(",
  ")",
  "/",
  "*",
  "-",
  "+",
  "9",
  "8",
  "7",
  "6",
  "5",
  "4",
  "3",
  "2",
  "1",
  "0",
  ".",
  "%",
  " ",
];

document.querySelectorAll(".charKey").forEach(function (btn) {
  btn.addEventListener(
    "click",
    () => (input.value = input.value + btn.dataset.value)
  );
});

document
  .getElementById("copyToClipboard")
  .addEventListener("click", function (ev) {
    if (input.value !== "") {
      const button = ev.currentTarget;
      navigator.clipboard.writeText(input.value);
      button.innerText = "Copied!";
      button.classList.add("success");
      setTimeout(function () {
        button.innerText = "Copy";
        button.classList.remove("success");
      }, 2000);
    } else {
      alert("Está vazio!!!");
    }
  });

input.addEventListener("keydown", function (ev) {
  ev.preventDefault();
  if (allowedKeys.includes(ev.key)) {
    input.value += ev.key;
    return;
  }
  if (ev.key === "Backspace") {
    input.value = input.value.slice(0, -1);
    return;
  }
  if (ev.key === "Enter") {
    calcular();
    return;
  }
});

document
  .getElementById("clear")
  .addEventListener("click", () => ((input.value = ""), input.focus()));

document.getElementById("equal").addEventListener("click", calcular);

function calcular() {
  try {
    const resultado = eval(input.value);
    input.value = resultado;
  } catch {
    input.classList.add("error");
    input.value = "Erro!!!";
    setTimeout(function () {
      input.classList.remove("error");
      input.value = "";
    }, 2000);
  }
}

document.getElementById("themeSwitcher").addEventListener("click", function () {
  if (main.dataset.theme === "dark") {
    root.style.setProperty("--bg-color", "#f1f5f9");
    root.style.setProperty("--font-color", "#212529");
    root.style.setProperty("--primary-color", "#1f9900");
    root.style.setProperty("--border-color", "#0c0202");
    main.dataset.theme = "light";
  } else {
    root.style.setProperty("--bg-color", "#212529");
    root.style.setProperty("--font-color", "#f1f5f9");
    root.style.setProperty("--primary-color", "#4dff91");
    root.style.setProperty("--border-color", "#666");
    main.dataset.theme = "dark";
  }
});
