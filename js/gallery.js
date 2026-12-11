function upDate(previewPic) {
  console.log("upDate triggered");
  console.log("alt:", previewPic.alt);
  console.log("src:", previewPic.src);
  document.getElementById("image").style.backgroundImage = "url('" + previewPic.src + "')";
  document.getElementById("image").innerHTML = previewPic.alt;
}

function unDo() {
  document.getElementById("image").style.backgroundImage = "url('')";
  document.getElementById("image").innerHTML = "Hover over an image below to display here.";
}

function addTabFocus() {
  console.log("Page loaded: adding tabindex to gallery images");
  var images = document.querySelectorAll(".preview");
  for (var i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }
}
