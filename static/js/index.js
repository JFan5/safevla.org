const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");

if (toggle && links) {
  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.querySelectorAll("[data-copy-target]").forEach((button) => {
  button.addEventListener("click", async () => {
    const target = document.getElementById(button.dataset.copyTarget);
    if (!target) {
      return;
    }

    const text = target.textContent.trim();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(target);
      selection.removeAllRanges();
      selection.addRange(range);
      document.execCommand("copy");
      selection.removeAllRanges();
    }

    const original = button.textContent;
    button.textContent = "Copied";
    button.classList.add("is-copied");
    window.setTimeout(() => {
      button.textContent = original;
      button.classList.remove("is-copied");
    }, 1600);
  });
});

// Safety column: draw a proportional bar behind the value.
document.querySelectorAll("td.lead").forEach((cell) => {
  const pct = parseFloat(cell.textContent);
  if (!Number.isNaN(pct)) {
    cell.style.setProperty("--w", `${pct}%`);
  }
});

// Metric headers (marked with an arrow) sort their table; a second click reverses.
document.querySelectorAll("table").forEach((table) => {
  const tbody = table.tBodies[0];
  table.querySelectorAll("th").forEach((th, col) => {
    const label = th.textContent;
    if (!/[↑↓]/.test(label)) {
      return;
    }
    th.classList.add("sortable");
    th.addEventListener("click", () => {
      const current = th.getAttribute("aria-sort");
      // First click puts the better end first: higher for up-arrow metrics, lower for down-arrow.
      const desc = current ? current === "ascending" : label.includes("↑");
      table.querySelectorAll("th[aria-sort]").forEach((h) => h.removeAttribute("aria-sort"));
      th.setAttribute("aria-sort", desc ? "descending" : "ascending");
      const rows = [...tbody.rows].sort((a, b) => {
        const d = parseFloat(a.cells[col].textContent) - parseFloat(b.cells[col].textContent);
        return desc ? -d : d;
      });
      tbody.append(...rows);
    });
  });
});
