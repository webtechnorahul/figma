const canvas = document.getElementById("canvas");
const layers = document.getElementById("layers");
const colorPicker = document.getElementById("colorPicker");
const pagesList = document.getElementById("pagesList");
const addPageBtn = document.getElementById("addPage");
const textColor=document.getElementById("textColor");
const saveBtn = document.getElementById("saveBtn");
const projectTitle = document.getElementById("projectTitle");
const widthInput = document.getElementById("widthInput");
const heightInput = document.getElementById("heightInput");
let rightSideBar=document.querySelector(".rightbar");
let hide_prop=document.getElementById("hide_prop");
let selected = null;
// page system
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
  pageDiv.innerHTML =`Page ${pageCount} <i class="ri-delete-bin-line" onclick="deleteSelectedPage()"></i>`;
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

// drag and move element 
function makeDraggable(el) {
  selected = el;

  el.onmousedown = e => {
    selected = el;
    rightSideBar.style.display="none";
    el.style.border= "2px solid red";
    let shiftX = e.clientX - el.offsetLeft;
    let shiftY = e.clientY - el.offsetTop;

    document.onmousemove = e => {

      rightSideBar.style.display="block";
      el.style.left = e.clientX - shiftX + "px";
      el.style.top = e.clientY - shiftY + "px";
    };
    document.onmouseup = () => {
      rightSideBar.style.display="block";
      selected.style.border="none";
      document.onmousemove = null;
    };
     // show current size
  widthInput.value = el.offsetWidth;
  heightInput.value = el.offsetHeight;
  znIndexInput.value = window.getComputedStyle(el).zIndex;

  };
}
//save file in localstorage
saveBtn.onclick = () => {
  saveProject();
};
function saveProject() {

  // current page save
  if (currentPage) {
    pages[currentPage] = canvas.innerHTML;
  }

  const projectData = {
    pages: pages,
    currentPage: currentPage,
    pageCount: pageCount,
    savedAt: new Date().toLocaleString()
  };

  // 🔹 get all saved projects
  let allProjects =
    JSON.parse(localStorage.getItem("figmaProjects")) || {};

  // 🔹 unique file name
  const projectId = "project_" + Date.now();

  // 🔹 save new file
  allProjects[projectId] = projectData;
  localStorage.removeItem('figmaProjects');

  // 🔹 store back
  localStorage.setItem("figmaProjects", JSON.stringify(allProjects));

  alert("✅ New File Saved Successfully");
}
//load project through localstorage 
function loadProject() {

  const data = localStorage.getItem("figmaProjects");

  if (!data) {
    createPage();
    return;
  }

  const allProjects = JSON.parse(data);

  // ✅ latest project pick karo
  const projectIds = Object.keys(allProjects);
  const lastProjectId = projectIds[projectIds.length - 1];

  const project = allProjects[lastProjectId];

  // ✅ restore data
  pages = project.pages || {};
  currentPage = project.currentPage;
  pageCount = project.pageCount || 1;

  pagesList.innerHTML = "";

  // ✅ pages sidebar build
  Object.keys(pages).forEach((pageId, index) => {

    const pageDiv = document.createElement("div");
    pageDiv.className = "item";
    pageDiv.innerHTML =  `Page ${index + 1} <i class="ri-delete-bin-line" onclick="deleteSelectedPage()"></i>`;
    pageDiv.dataset.page = pageId;

    pageDiv.onclick = () => {
      switchPage(pageId);
    };

    pagesList.appendChild(pageDiv);
  });

  // ✅ DEFAULT CANVAS LOAD
  if (currentPage && pages[currentPage]) {
    canvas.innerHTML = pages[currentPage];
  } else {
    const firstPage = Object.keys(pages)[0];
    currentPage = firstPage;
    canvas.innerHTML = pages[firstPage];
  }

  // ✅ restore drag + layers
  rebuildCanvas();
  rebuildLayers();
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
  div.style.zIndex="1";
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
  div.style.zIndex="1";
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
  div.style.zIndex="1";
  canvas.appendChild(div);
  makeDraggable(div);
  selected = div;

  addLayer("Text", div);
}
function addTriangle() {
  const div = document.createElement("div");

  div.className = "triangle";
  div.dataset.id = Date.now();
  div.style.left = "250px";
  div.style.top = "150px";
  div.style.zIndex="1";

  canvas.appendChild(div);
  makeDraggable(div);

  selected = div;

  addLayer("Triangle", div);
}
// WIDTH and height changer
widthInput.addEventListener("input", () => {
  if (!selected) return;

  selected.style.width = widthInput.value + "px";
});
heightInput.addEventListener("input", () => {
  if (!selected) return;

  selected.style.height = heightInput.value + "px";
});
znIndexInput.addEventListener("input", () => {
  if (!selected) return;
  selected.style.zIndex = znIndexInput.value;
});




//color in background and text
colorPicker.addEventListener("input", e => {
  if (!selected) return;

  if (selected.classList.contains("triangle")) {
    selected.style.backgroundColor = e.target.value;
  } else {
    selected.style.backgroundColor = e.target.value;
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
    if (el.classList.contains("triangle")) name = "Triangle";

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
loadProject();

// html animation ke liye



/* menu icon ke liye*/
document.getElementById("menuIcon").onclick = () => {
  window.location.href = "index.html";
};
/*file name change karne(Untitled to custom name) ke liye*/

projectTitle.addEventListener("click", enableRename);
function enableRename() {

  const oldText = projectTitle.innerText;

  const input = document.createElement("input");
  input.type = "text";
  input.value = oldText;

  input.style.width = "180px";
  input.style.fontSize = "16px";
  input.style.fontWeight = "600";
  input.style.border = "1px solid #aaa";
  input.style.padding = "4px";
  input.style.borderRadius = "4px";

  projectTitle.replaceWith(input);
  input.focus();
  input.select();

  function saveRename() {
    const span = document.createElement("span");
    span.id = "projectTitle";
    span.innerText = input.value.trim() || "Untitled";

    // 🔥 save project name
    localStorage.setItem("currentProjectName", span.innerText);

    input.replaceWith(span);

    span.addEventListener("click", enableRename);
  }

  // Enter press
  input.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      saveRename();
    }
  });

  // click outside
  input.addEventListener("blur", saveRename);
}
const savedName = localStorage.getItem("currentProjectName");
if (savedName) {
  projectTitle.innerText = savedName;
}

/*page hide click pages arrow icon*/
// html function
function hide(){
  if(pagesList.style.display=="none")
    pagesList.style.display="block";
  else pagesList.style.display="none";

}
/* hide right sidebar */
hide_prop.addEventListener('click',()=>{
  rightSideBar.style.display="none";
})
/*page deletion code here */
function deleteSelectedPage() {

  if (!currentPage) {
    alert("No page selected");
    return;
  }

  // at least one page must exist
  if (Object.keys(pages).length === 1) {
    alert("At least one page must exist");
    return;
  }

  // ✅ confirm popup
  const confirmDelete = confirm(
    "Are you sure you want to delete this page?"
  );

  if (!confirmDelete) return;

  /* =============================
     DELETE FROM MEMORY
  ==============================*/

  delete pages[currentPage];

  /* =============================
     DELETE FROM UI
  ==============================*/

  const pageDiv = document.querySelector(
    `[data-page="${currentPage}"]`
  );

  if (pageDiv) pageDiv.remove();

  /* =============================
     SWITCH TO ANOTHER PAGE
  ==============================*/

  const remainingPages = Object.keys(pages);
  currentPage = remainingPages[0];

  canvas.innerHTML = pages[currentPage];

  rebuildCanvas();
  rebuildLayers();
  localStorage.removeItem('figmaProjects');
  saveProject();

  /* =============================
     🔥 DELETE FROM LOCALSTORAGE
  ==============================*/

  const allProjects =
    JSON.parse(localStorage.getItem("figmaProjects")) || {};

  // find current project
  const projectIds = Object.keys(allProjects);
  const lastProjectId = projectIds[projectIds.length - 1];

  if (allProjects[lastProjectId]) {
    allProjects[lastProjectId].pages = pages;
    allProjects[lastProjectId].currentPage = currentPage;
    allProjects[lastProjectId].pageCount = remainingPages.length;

    localStorage.setItem(
      "figmaProjects",
      JSON.stringify(allProjects)
    );
  }
}

/* share function here */
document.getElementById("shareBtn").onclick = shareProject;

function shareProject() {

  html2canvas(canvas).then(canvasImage => {

    canvasImage.toBlob(blob => {

      const file = new File(
        [blob],
        "design.png",
        { type: "image/png" }
      );

      // ✅ modern browser support
      if (navigator.share) {

        navigator.share({
          title: "My Design",
          text: "Check my canvas design",
          files: [file]
        });

      } else {

        // fallback download
        const link = document.createElement("a");
        link.download = "design.png";
        link.href = canvasImage.toDataURL();
        link.click();

        alert("Image downloaded — share manually");
      }
    });
  });
}
/* download function work here */
document.getElementById("downloadBtn").onclick = downloadProject;

function downloadProject() {

  html2canvas(canvas).then(canvasImage => {

    const link = document.createElement("a");

    link.download = "my-design.png";
    link.href = canvasImage.toDataURL("image/png");

    link.click();
  });
}
/* front bring the selected element */
let globalZIndex = 0;
function bringToFront() {
  if (!selected) return;

  globalZIndex++;
  selected.style.zIndex = globalZIndex;
}
function sendToBack() {
  if (!selected) return;
  if(globalZIndex==0){
    return;
  }

  globalZIndex--;
  selected.style.zIndex = globalZIndex;
}


