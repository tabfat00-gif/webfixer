"use strict";

const filterButtons = document.querySelectorAll("[data-filter]");
const resourceItems = document.querySelectorAll(".demo-item");
const status = document.getElementById("filter-status");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    let visibleCount = 0;

    resourceItems.forEach((item) => {
      const matches = selected === "all" || item.dataset.category === selected;
      item.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    filterButtons.forEach((candidate) => {
      candidate.setAttribute("aria-pressed", String(candidate === button));
    });

    const label = selected === "all" ? "all" : selected;
    status.textContent = `Showing ${visibleCount} ${label} item${visibleCount === 1 ? "" : "s"}.`;
  });
});
