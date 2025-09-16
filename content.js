// JS fallback to catch late/dynamic inserts
function apply(root = document) {
  root.querySelectorAll(".ytp-chapter-container").forEach((el) => {
    el.style.flexBasis = "auto";
  });
}

apply();

const observer = new MutationObserver((mutations) => {
  for (const m of mutations) {
    if (m.type === "childList") {
      m.addedNodes.forEach((n) => {
        if (!(n instanceof Element)) return;
        if (n.matches?.(".ytp-chapter-container")) {
          n.style.flexBasis = "auto";
        }
        n.querySelectorAll?.(".ytp-chapter-container").forEach((el) => {
          el.style.flexBasis = "auto";
        });
      });
    } else if (
      m.type === "attributes" &&
      m.target instanceof Element &&
      m.target.classList.contains("ytp-chapter-container")
    ) {
      m.target.style.flexBasis = "auto";
    }
  }
});

observer.observe(document.documentElement, {
  childList: true,
  subtree: true,
  attributes: true,
  attributeFilter: ["class"]
});
