function upDate(previewPic) {
  console.log("Gallery event triggered");
  console.log("Alt text:", previewPic.alt);
  console.log("Image source:", previewPic.src);

  const imageArea = document.getElementById("image");
  imageArea.style.backgroundImage = "url('" + previewPic.src + "')";
  imageArea.querySelector("h2").textContent = previewPic.parentElement.querySelector("figcaption").textContent.trim();
  imageArea.querySelector("p:not(.eyebrow)").textContent = previewPic.alt;
}

function unDo() {
  console.log("Reset gallery preview");
  const imageArea = document.getElementById("image");
  imageArea.style.backgroundImage = "";
  imageArea.querySelector("h2").textContent = "Explore Vietnamese cuisine";
  imageArea.querySelector("p:not(.eyebrow)").textContent = "Hover over or focus on a dish below to discover it.";
}

function addTabindex() {
  console.log("Page loaded: adding tabindex to gallery images");
  const images = document.querySelectorAll(".food-card img");
  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }
}
