const canvas = document.getElementById("canvas");
const layers = document.getElementById("layers");
const colorPicker = document.getElementById("colorPicker");
const pagesList = document.getElementById("pagesList");
const addPageBtn = document.getElementById("addPage");
const textColor=document.getElementById("textColor");
let selected = null;

/* ===============================
   PAGE SYSTEM
================================ */

let pages = {};
let currentPage = null;
let pageCount = 0;

/* create new page */
function createPage() {
  pageCount++;

  const pageId = "page" + pageCount;

  pages[pageId] = "";

  const pageDiv = document.createElement("div");
  pageDiv.className = "item";
  pageDiv.innerText = "Page " + pageCount;
  pageDiv.dataset.page = pageId;

  pageDiv.onclick = () => switchPage(pageId);

  pagesList.appendChild(pageDiv);

  if (!currentPage) {
    switchPage(pageId);
  }
}

/* switch page */
function switchPage(pageId) {

  if (currentPage) {
    pages[currentPage] = canvas.innerHTML;
  }

  canvas.innerHTML = pages[pageId] || "";
  currentPage = pageId;

  rebuildCanvas();
  rebuildLayers();
}

/* ===============================
   DRAG
================================ */

function makeDraggable(el) {
  el.onmousedown = e => {
    selected = el;

    let shiftX = e.clientX - el.offsetLeft;
    let shiftY = e.clientY - el.offsetTop;

    document.onmousemove = e => {
      el.style.left = e.clientX - shiftX + "px";
      el.style.top = e.clientY - shiftY + "px";
    };

    document.onmouseup = () => {
      document.onmousemove = null;
    };
  };
}

/* ===============================
   ELEMENT ADD
================================ */

function addBox() {
  const div = document.createElement("div");
  div.className = "box";
  div.dataset.id = Date.now();
  div.style.left = "100px";
  div.style.top = "100px";

  canvas.appendChild(div);
  makeDraggable(div);
  selected = div;

  addLayer("Rectangle", div);
}

function addCircle() {
  const div = document.createElement("div");
  div.className = "circle";
  div.dataset.id = Date.now();
  div.style.left = "150px";
  div.style.top = "150px";

  canvas.appendChild(div);
  makeDraggable(div);
  selected = div;

  addLayer("Circle", div);
}

function addText() {
  const div = document.createElement("div");
  div.className = "text";
  div.dataset.id = Date.now();
  div.contentEditable = true;
  div.innerText = "Text";
  div.style.left = "200px";
  div.style.top = "200px";

  canvas.appendChild(div);
  makeDraggable(div);
  selected = div;

  addLayer("Text", div);
}

//color in background and text
colorPicker.addEventListener("input", e => {
  if (selected) {
    selected.style.background = e.target.value;

  }
});
textColor.addEventListener("input", e => {
  if (selected) {
    selected.style.color = e.target.value;
  }
});

// remove element from canvas and layer
function deleteItem() {
  if (selected) {
    removeFromLayer(selected);
    selected.remove();
    selected = null;
  }
}
// layer build
function addLayer(name, element) {
  const div = document.createElement("div");
  div.className = "item";
  div.innerText = name;
  div.dataset.id = element.dataset.id;

  div.onclick = () => {
    selected = element;
  };

  layers.appendChild(div);
}

function removeFromLayer(element) {
  document.querySelectorAll(".item").forEach(layer => {
    if (layer.dataset.id === element.dataset.id) {
      layer.remove();
    }
  });
}

// rebuild layers on page switch
function rebuildLayers() {
  layers.innerHTML = "";

  Array.from(canvas.children).forEach(el => {
    let name = "Element";

    if (el.classList.contains("box")) name = "Rectangle";
    if (el.classList.contains("circle")) name = "Circle";
    if (el.classList.contains("text")) name = "Text";

    addLayer(name, el);
  });
}

// rebuild drag after innerHTML load
function rebuildCanvas() {
  Array.from(canvas.children).forEach(el => {
    makeDraggable(el);
    el.onclick = () => (selected = el);
  });
}
// add pages
addPageBtn.onclick = () => {
  createPage();
};
// default page
createPage();
