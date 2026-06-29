import { ShadowLayer } from "./shadowLayer.js";
import { queryDeep } from "./queryDeep.js";

ShadowLayer.enable();

window.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("scan");

  btn.addEventListener("click", () => {
    const nodes = queryDeep(".target");

    console.log(nodes);

    document.getElementById("output").textContent =
      "Found: " + nodes.length;
  });
});
