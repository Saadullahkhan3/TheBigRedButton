// import { getFullURL } from "index.js"

const mainEl = document.querySelector("main");
const img = new Image();
img.src = getFullURL("assets/bg2.png");

const setBgWidth = () => {
  // if (!img.naturalHeight) return;
  const w = img.naturalWidth * (mainEl.clientHeight / img.naturalHeight);
  mainEl.style.setProperty("--tile-w", `${w}px`);
};

img.onload = setBgWidth;
window.addEventListener("resize", setBgWidth);

