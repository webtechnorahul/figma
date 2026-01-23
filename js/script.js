const canvas = document.getElementById("canvas");
let selected = null;

function addBox() {
  const box = document.createElement("div");
  box.style.width = "100px";
  box.style.height = "100px";
  box.style.background = "skyblue";
  box.style.position = "absolute";
  box.style.top = "50px";
  box.style.left = "50px";
  box.draggable = true;

  box.addEventListener("click", () => {
    selected = box;
  });

  canvas.appendChild(box);
}

function addText() {
  const text = document.createElement("div");
  text.innerText = "Text";
  text.contentEditable = true;
  text.style.position = "absolute";
  text.style.top = "100px";
  text.style.left = "100px";
  text.style.fontSize = "20px";

  text.addEventListener("click", () => {
    selected = text;
  });

  canvas.appendChild(text);
}

document.getElementById("colorPicker").addEventListener("input", e => {
  if (selected) {
    selected.style.background = e.target.value;
    selected.style.color = e.target.value;
  }
});
